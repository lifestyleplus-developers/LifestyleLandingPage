import { NextResponse } from 'next/server';
import { validateEnquiry, formatEnquiry, describeServices } from '../../../lib/enquiry';

/** Where enquiries go. Secrets come from env vars; recipients default to the site owner. */
const WHATSAPP_TO = process.env.ENQUIRY_WHATSAPP_PHONE || '+917204094741';
const EMAIL_TO = process.env.ENQUIRY_TO_EMAIL || 'mustafa@lifestyleplusai.com';
/** Sent from the domain the Resend integration verifies (RESEND_EMAIL_DOMAIN). */
const EMAIL_FROM =
  process.env.ENQUIRY_FROM_EMAIL ||
  `Lifestyle+AI <enquiries@${process.env.RESEND_EMAIL_DOMAIN || 'lifestyleplusai.com'}>`;

const REQUEST_TIMEOUT_MS = 8000;
const MAX_BODY_BYTES = 4096;

/** Best-effort rate limit per IP; instances are reused on Fluid Compute. */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const recentByIp = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (recentByIp.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  const limited = recent.length >= RATE_LIMIT_MAX;
  recentByIp.set(ip, limited ? recent : [...recent, now]);
  return limited;
}

function reply(status, success, error = null) {
  return NextResponse.json({ success, error }, { status });
}

async function sendWhatsApp(text) {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!apiKey) throw new Error('CALLMEBOT_API_KEY is not set');
  const url = new URL('https://api.callmebot.com/whatsapp.php');
  url.search = new URLSearchParams({ phone: WHATSAPP_TO, text, apikey: apiKey }).toString();
  const res = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  const body = await res.text();
  if (!res.ok || /error|apikey is invalid/i.test(body)) {
    throw new Error(`CallMeBot ${res.status}: ${body.slice(0, 200)}`);
  }
}

async function sendEmail(text, { services, other, name }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not set');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: EMAIL_FROM, to: [EMAIL_TO], subject: `New enquiry from ${name}: ${describeServices({ services, other })}`, text }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
}

export async function POST(request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return reply(413, false, 'That message is too long.');

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, false, 'Something went wrong. Please try again.');
  }

  // Hidden field only bots fill in (named so browsers don't autofill it): pretend it worked, send nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') return reply(200, true);

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) return reply(429, false, 'Too many requests. Please try again in a few minutes.');

  const { data, error } = validateEnquiry(body);
  if (error) return reply(400, false, error);

  const text = formatEnquiry(data);
  const results = await Promise.allSettled([sendWhatsApp(text), sendEmail(text, data)]);
  const channels = ['whatsapp', 'email'];
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`[enquiry] ${channels[i]} delivery failed:`, r.reason?.message);
  });

  const delivered = results.some((r) => r.status === 'fulfilled');
  if (!delivered) {
    return reply(502, false, "We couldn't send that just now. Please try again, or email mustafa@lifestyleplusai.com.");
  }
  return reply(200, true);
}
