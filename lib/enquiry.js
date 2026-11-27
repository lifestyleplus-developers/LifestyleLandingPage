/**
 * Shared rules for the contact form's enquiry: the choices it offers, and the
 * validation the server applies before anything is sent anywhere.
 */

export const SERVICE_OPTIONS = [
  'AI Product',
  'Mobile App',
  'Website',
  'Backend / Automation',
  'MVP',
  'Something else',
];

/** Example ideas typed into the step-2 placeholder, matched to the chosen services. */
export const DETAIL_EXAMPLES = {
  'AI Product': [
    'an AI chatbot that answers customer questions',
    'an AI that reads invoices and fills our sheets',
    'a smart assistant for my sales team',
  ],
  'Mobile App': [
    'a booking app for my clinic',
    'a delivery app for my restaurant',
    'a loyalty app for my salon',
  ],
  Website: [
    'a website for my interior design studio',
    'an online store for handmade jewellery',
    'a portfolio site for my architecture firm',
  ],
  'Backend / Automation': [
    'turn WhatsApp orders into invoices automatically',
    'connect our CRM to our billing system',
    'one dashboard that syncs all our outlets',
  ],
  MVP: [
    'a marketplace for renting lab equipment',
    'an MVP to show investors next month',
    'a subscription app for fitness coaches',
  ],
  'Something else': [
    'a booking app for my clinic',
    'an AI that sorts customer emails',
    'an online store for my bakery',
  ],
};

/**
 * Examples for the picked services, taking one from each in turn so a mix of
 * picks shows a mix of ideas. Nothing picked falls back to general examples.
 */
export function examplesFor(services) {
  const lists = (services && services.length ? services : ['Something else'])
    .map((s) => DETAIL_EXAMPLES[s])
    .filter(Boolean);
  const longest = Math.max(0, ...lists.map((l) => l.length));
  const mixed = [];
  for (let i = 0; i < longest; i++) {
    lists.forEach((list) => {
      if (list[i] && !mixed.includes(list[i])) mixed.push(list[i]);
    });
  }
  return mixed.length ? mixed : DETAIL_EXAMPLES['Something else'];
}

/** The service whose tile turns into a text box for the visitor's own answer. */
export const OTHER_SERVICE = 'Something else';
export const OTHER_MIN_LENGTH = 2;
export const OTHER_MAX_LENGTH = 60;
export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 80;
export const DETAILS_MIN_LENGTH = 3;
export const DETAILS_MAX_LENGTH = 500;
export const DEFAULT_COUNTRY_CODE = '+91';

/** Country codes offered in the form: India first, then the Gulf, then key markets (A–Z). */
export const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+971', flag: '🇦🇪', name: 'United Arab Emirates' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+974', flag: '🇶🇦', name: 'Qatar' },
  { code: '+968', flag: '🇴🇲', name: 'Oman' },
  { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
  { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
  { code: '+1', flag: '🇨🇦', name: 'Canada' },
  { code: '+20', flag: '🇪🇬', name: 'Egypt' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+852', flag: '🇭🇰', name: 'Hong Kong' },
  { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
  { code: '+353', flag: '🇮🇪', name: 'Ireland' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+254', flag: '🇰🇪', name: 'Kenya' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+977', flag: '🇳🇵', name: 'Nepal' },
  { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
  { code: '+64', flag: '🇳🇿', name: 'New Zealand' },
  { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
  { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
  { code: '+63', flag: '🇵🇭', name: 'Philippines' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+27', flag: '🇿🇦', name: 'South Africa' },
  { code: '+34', flag: '🇪🇸', name: 'Spain' },
  { code: '+94', flag: '🇱🇰', name: 'Sri Lanka' },
  { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
  { code: '+66', flag: '🇹🇭', name: 'Thailand' },
  { code: '+90', flag: '🇹🇷', name: 'Turkey' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+1', flag: '🇺🇸', name: 'United States' },
];

/**
 * Join the chosen country code and the typed number. A number typed with its own
 * "+" code is used as typed; a leading trunk 0 ("0501234567") is dropped.
 */
export function composePhone(countryCode, typed) {
  const raw = typeof typed === 'string' ? typed.trim() : '';
  if (raw.startsWith('+')) return raw;
  const local = raw.replace(/^0+/, '');
  return local ? `${countryCode} ${local}` : '';
}

/** Local numbers without a country code are assumed to be Indian mobiles (10 digits). */
const LOCAL_NUMBER_DIGITS = 10;
/** E.164 allows up to 15 digits after the +; real numbers have at least 8. */
const INTERNATIONAL_MIN_DIGITS = 8;
const INTERNATIONAL_MAX_DIGITS = 15;

/**
 * Turn what a visitor typed into an international number (+919876543210),
 * or return null when it can't be a real phone number.
 */
export function normalizePhone(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');

  if (hasPlus) {
    // India (+91) mobiles are exactly 10 digits; no other country code starts with 91.
    if (digits.startsWith('91')) return digits.length === LOCAL_NUMBER_DIGITS + 2 ? `+${digits}` : null;
    const validLength = digits.length >= INTERNATIONAL_MIN_DIGITS && digits.length <= INTERNATIONAL_MAX_DIGITS;
    return validLength ? `+${digits}` : null;
  }
  // "09876543210" → drop the trunk 0; "919876543210" → already has India's code.
  const local = digits.length === LOCAL_NUMBER_DIGITS + 1 && digits.startsWith('0') ? digits.slice(1) : digits;
  if (local.length === LOCAL_NUMBER_DIGITS) return `${DEFAULT_COUNTRY_CODE}${local}`;
  if (local.length === LOCAL_NUMBER_DIGITS + 2 && local.startsWith('91')) return `+${local}`;
  return null;
}

/**
 * Validate a raw enquiry from the browser. Returns { data } with cleaned values,
 * or { error } with a message that is safe to show the visitor.
 */
export function validateEnquiry(input) {
  const body = input && typeof input === 'object' ? input : {};
  const services = Array.isArray(body.services)
    ? [...new Set(body.services.filter((s) => typeof s === 'string').map((s) => s.trim()))]
    : [];
  const details = typeof body.details === 'string' ? body.details.trim().replace(/\s+/g, ' ') : '';
  const name = typeof body.name === 'string' ? body.name.trim().replace(/\s+/g, ' ') : '';
  const other = typeof body.other === 'string' ? body.other.trim().replace(/\s+/g, ' ') : '';
  const phone = normalizePhone(body.phone);

  if (services.length === 0 || !services.every((s) => SERVICE_OPTIONS.includes(s))) {
    return { error: 'Please choose what you need done.' };
  }
  const wantsOther = services.includes(OTHER_SERVICE);
  if (wantsOther && other.length < OTHER_MIN_LENGTH) {
    return { error: 'Please tell us what else you need.' };
  }
  if (other.length > OTHER_MAX_LENGTH) {
    return { error: `Please keep it under ${OTHER_MAX_LENGTH} characters.` };
  }
  if (details.length < DETAILS_MIN_LENGTH) {
    return { error: 'Please tell us a little about it.' };
  }
  if (details.length > DETAILS_MAX_LENGTH) {
    return { error: `Please keep it under ${DETAILS_MAX_LENGTH} characters.` };
  }
  if (name.length < NAME_MIN_LENGTH) {
    return { error: 'Please tell us your name or company.' };
  }
  if (name.length > NAME_MAX_LENGTH) {
    return { error: `Please keep it under ${NAME_MAX_LENGTH} characters.` };
  }
  if (!phone) {
    return { error: 'Please enter a valid phone number.' };
  }
  return { data: { services, other: wantsOther ? other : '', details, name, phone } };
}

/** The picked services as one line, with the visitor's own words for "something else". */
export function describeServices({ services, other }) {
  return services.map((s) => (s === OTHER_SERVICE && other ? `${s} (${other})` : s)).join(', ');
}

/** One plain-text summary used for both the WhatsApp message and the email. */
export function formatEnquiry({ services, other, details, name, phone }) {
  return `New enquiry from lifestyleplusai\n\nFrom: ${name}\nNeeds: ${describeServices({ services, other })}\nAbout: ${details}\nNumber: ${phone}`;
}
