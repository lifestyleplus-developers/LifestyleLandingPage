"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Globe, MessageCircle, Rocket, Smartphone, Sparkles, Workflow } from "lucide-react";
import { useTypewriter } from "./useTypewriter";
import {
  SERVICE_OPTIONS,
  DETAILS_MAX_LENGTH,
  NAME_MAX_LENGTH,
  OTHER_SERVICE,
  OTHER_MIN_LENGTH,
  OTHER_MAX_LENGTH,
  NAME_MIN_LENGTH,
  DEFAULT_COUNTRY_CODE,
  COUNTRY_CODES,
  examplesFor,
  composePhone,
  validateEnquiry,
  describeServices,
} from "../lib/enquiry";

const STEPS = [
  { key: "service", question: "What do you need done?" },
  { key: "details", question: "Tell us a little about it" },
  { key: "name", question: "What's your name or company?" },
  { key: "phone", question: "What's your number so we can send you a quote?" },
];
const LAST_STEP = STEPS.length - 1;

/** Icon for each service tile (same family as the "what we build" band). */
const SERVICE_ICONS = {
  "AI Product": Sparkles,
  "Mobile App": Smartphone,
  Website: Globe,
  "Backend / Automation": Workflow,
  MVP: Rocket,
  "Something else": MessageCircle,
};
const SLIDE_DISTANCE = 40;

/** Country is stored by name (+1 is shared by the US and Canada). */
const DEFAULT_COUNTRY = COUNTRY_CODES.find((c) => c.code === DEFAULT_COUNTRY_CODE);
/** `website` is the hidden bot trap (browsers don't autofill it, unlike "company"). */
const EMPTY_FORM = { services: [], other: "", details: "", name: "", country: DEFAULT_COUNTRY.name, phone: "", website: "" };

/** Focus an input as soon as its step has slid in (it mounts after the old step leaves). */
const focusOnMount = (el) => el?.focus({ preventScroll: true });

/**
 * One-question-at-a-time enquiry form (Tally style). Step 1 allows several
 * services; every step moves on with Next. The enquiry is sent to the site
 * owner's WhatsApp and email by /api/enquiry. `glass` gives it the mobile
 * menu's glass surface, for use over an image.
 */
export default function ContactForm({ glass = false }) {
  const cardClass = `contact-form-card ${glass ? "contact-form-card--glass" : ""}`;
  const gloss = glass ? <span className="mcc-gloss" aria-hidden="true" /> : null;
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();

  // Step 2's placeholder types out example ideas for the chosen services.
  const servicesKey = form.services.join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const examples = useMemo(() => examplesFor(form.services), [servicesKey]);
  const typedExample = useTypewriter(examples, {
    typingSpeed: 55,
    deletingSpeed: 25,
    pauseDuration: 1600,
    active: step === 1 && !form.details && !reduceMotion,
  });
  const detailsPlaceholder = reduceMotion ? examples[0] : typedExample;

  // The message for whatever is wrong on a step ("" when it's fine). Shown when a field is left, never while typing.
  const stepMessage = (stepIndex, values) => {
    const { error: invalid } = validateEnquiry({
      services: values.services,
      other: values.other,
      details: stepIndex >= 1 ? values.details : "ok-details",
      name: stepIndex >= 2 ? values.name : "ok-name",
      phone: stepIndex >= 3 ? composePhone((COUNTRY_CODES.find((c) => c.name === values.country) || DEFAULT_COUNTRY).code, values.phone) : "+10000000000",
    });
    return invalid || "";
  };
  const checkField = () => setError(stepMessage(step, form));

  // An error stays until the field is fixed, then clears the moment it is.
  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError((current) => (current && !stepMessage(step, { ...form, [key]: value }) ? "" : current));
  };

  const goTo = (next) => {
    setError("");
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const toggleService = (service) => {
    setError("");
    setForm((prev) => {
      const removing = prev.services.includes(service);
      return {
        ...prev,
        services: removing ? prev.services.filter((s) => s !== service) : [...prev.services, service],
      };
    });
  };

  // Typing into "Something else" picks it; emptying the box un-picks it.
  const setOtherText = (value) => {
    setError("");
    setForm((prev) => {
      const picked = prev.services.includes(OTHER_SERVICE);
      const wanted = value.trim().length > 0;
      let services = prev.services;
      if (wanted && !picked) services = [...prev.services, OTHER_SERVICE];
      if (!wanted && picked) services = prev.services.filter((s) => s !== OTHER_SERVICE);
      return { ...prev, other: value, services };
    });
  };

  const country = COUNTRY_CODES.find((c) => c.name === form.country) || DEFAULT_COUNTRY;
  const fullPhone = composePhone(country.code, form.phone);
  const typedOwnCode = form.phone.trim().startsWith("+");

  const submit = async () => {
    const enquiry = { services: form.services, other: form.other, details: form.details, name: form.name, phone: fullPhone, website: form.website };
    const { error: invalid } = validateEnquiry(enquiry);
    if (invalid) {
      setError(invalid);
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) {
        setStatus("idle");
        setError(result.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Couldn't connect. Check your internet and try again.");
    }
  };

  const onNext = (event) => {
    event.preventDefault();
    if (step === 0) {
      if (form.services.length === 0) {
        setError("Please choose at least one.");
        return;
      }
      if (form.services.includes(OTHER_SERVICE) && form.other.trim().length < OTHER_MIN_LENGTH) {
        setError("Please tell us what else you need.");
        return;
      }
      goTo(1);
      return;
    }
    if (step === 1) {
      if (form.details.trim().length < 3) {
        setError("Please tell us a little about it.");
        return;
      }
      goTo(2);
      return;
    }
    if (step === 2) {
      if (form.name.trim().length < NAME_MIN_LENGTH) {
        setError("Please tell us your name or company.");
        return;
      }
      goTo(3);
      return;
    }
    submit();
  };

  const offset = reduceMotion ? 0 : SLIDE_DISTANCE;
  const slide = {
    initial: (dir) => ({ opacity: 0, x: dir * offset }),
    animate: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -offset }),
  };

  if (status === "sent") {
    return (
      <div className={cardClass} role="status">
        {gloss}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="contact-form-done">
          <motion.span
            className="contact-form-tick"
            aria-hidden="true"
            initial={reduceMotion ? false : { scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </motion.span>
          <h3 className="contact-form-question">Thanks! We&apos;ll be in touch.</h3>
          <p className="contact-form-note">We&apos;ll send your quote to <span className="whitespace-nowrap">{fullPhone}</span>.</p>
          <dl className="contact-form-summary">
            <dt>you asked for</dt>
            <dd>{describeServices({ services: form.services, other: form.other })}</dd>
            <dt>about</dt>
            <dd>{form.details.trim()}</dd>
            <dt>from</dt>
            <dd>{form.name.trim()}</dd>
          </dl>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      {gloss}
      {/* Small cue that this is a form, and how long it takes. */}
      <p className="contact-form-kicker">Request a quote · takes under a minute</p>
      {/* Progress dots; the label for screen readers replaces the old "Step X of 3" text. */}
      <span className="sr-only">Step {step + 1} of {STEPS.length}</span>
      <div className="contact-form-dots" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s.key} className={i <= step ? "is-on" : ""} />
        ))}
      </div>

      {/* Bots fill every field; people never see this one. */}
      <input
        className="contact-form-trap"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website}
        onChange={(e) => update("website", e.target.value)}
      />

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.form
          key={step}
          custom={direction}
          variants={slide}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.28, ease: [0.2, 0.9, 0.25, 1] }}
          onSubmit={onNext}
          noValidate
        >
          <h3 className="contact-form-question" id={`contact-q-${step}`}>{STEPS[step].question}</h3>

          {step === 0 && (
            <>
              <div className="contact-form-chips" role="group" aria-labelledby="contact-q-0">
                {SERVICE_OPTIONS.map((option) => {
                  const selected = form.services.includes(option);
                  const Icon = SERVICE_ICONS[option];
                  // "Something else" is always a typing row: typing picks it, clearing the text un-picks it.
                  if (option === OTHER_SERVICE) {
                    return (
                      <label key={option} className={`contact-form-chip contact-form-chip--other ${selected ? "is-selected" : ""}`}>
                        {Icon && <Icon className="contact-form-chip-icon" size={18} strokeWidth={1.75} aria-hidden="true" />}
                        <input
                          className="contact-form-other-input"
                          type="text"
                          placeholder="something else? type it here"
                          aria-label="Something else: what do you need?"
                          maxLength={OTHER_MAX_LENGTH}
                          value={form.other}
                          onChange={(e) => setOtherText(e.target.value)}
                        />
                      </label>
                    );
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`contact-form-chip ${selected ? "is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => toggleService(option)}
                    >
                      {Icon && <Icon className="contact-form-chip-icon" size={18} strokeWidth={1.75} aria-hidden="true" />}
                      <span className="contact-form-chip-label">{option}</span>
                      {/* Round tick on the right: filled when selected, never changes the row's size. */}
                      <span className="contact-form-chip-check" aria-hidden="true">
                        <Check size={11} strokeWidth={3.5} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 1 && (
            <input
              ref={focusOnMount}
              className="contact-form-input"
              type="text"
              placeholder={detailsPlaceholder}
              maxLength={DETAILS_MAX_LENGTH}
              aria-labelledby="contact-q-1"
              aria-invalid={Boolean(error)}
              aria-describedby="contact-error"
              value={form.details}
              onChange={(e) => update("details", e.target.value)}
              onBlur={checkField}
            />
          )}

          {step === 2 && (
            <input
              ref={focusOnMount}
              className="contact-form-input"
              type="text"
              autoComplete="name"
              placeholder="priya, or acme clinic"
              maxLength={NAME_MAX_LENGTH}
              aria-labelledby="contact-q-2"
              aria-invalid={Boolean(error)}
              aria-describedby="contact-error"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={checkField}
            />
          )}

          {step === 3 && (
            <div className="contact-form-phone">
              {!typedOwnCode && (
                <label className="contact-form-country">
                  {/* Compact face (flag + code); the native picker opens on tap. */}
                  <span className="contact-form-country-face" aria-hidden="true">
                    {country.flag} {country.code}
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  </span>
                  <select
                    className="contact-form-country-select"
                    aria-label="Country code"
                    value={country.name}
                    onChange={(e) => update("country", e.target.value)}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.name} value={c.name}>{c.flag} {c.name} ({c.code})</option>
                    ))}
                  </select>
                </label>
              )}
              <input
                ref={focusOnMount}
                className="contact-form-input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Phone number"
                aria-labelledby="contact-q-3"
                aria-invalid={Boolean(error)}
                aria-describedby="contact-phone-hint contact-error"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                onBlur={() => form.phone.trim() && checkField()}
              />
              <span id="contact-phone-hint" className="sr-only">Choose your country code, then type your number.</span>
            </div>
          )}

          <p className="contact-form-error" id="contact-error" role="alert">{error}</p>

          {step === LAST_STEP && (
            <p className="contact-form-privacy">We'll only use your number to send your quote.</p>
          )}

          <div className="contact-form-actions">
            {step > 0 && (
              <button type="button" className="contact-form-back" onClick={() => goTo(step - 1)}>
                Back
              </button>
            )}
            <button
              type="submit"
              className="contact-form-next"
              disabled={status === "sending" || (step === 0 && form.services.length === 0)}
            >
              <span>{step === LAST_STEP ? (status === "sending" ? "Sending…" : "Get my quote") : "Next"}</span>
              <span className="contact-form-next-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2.25} />
              </span>
            </button>
          </div>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}
