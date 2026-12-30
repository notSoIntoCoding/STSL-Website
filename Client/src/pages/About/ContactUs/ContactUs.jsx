import { useState, useRef, useEffect } from "react";
import "./ContactUs.css";

/* ============================================================
   CONTACT PAGE — CONFIGURATION
   ⚙️ All editable content lives here. No need to touch JSX below.
   ============================================================ */


const PAGE_HERO = {
  label: "",
  /* */
  heading: [""],
  sub: "",
};

/* ⚙️ Form field configuration
   Each field: id, label, type, placeholder, required, optional note
   ⚠️ id values are used as HTML name + id attributes.
      If you rename them, update your backend field mapping too.
   ⚠️ Required fields: name, email, message
      Optional fields: phone, subject                           */
const FORM_FIELDS = {
  required: [
    {
      id: "name",
      label: "Full Name",
      type: "text",
      placeholder: "John Doe",
      autocomplete: "name",
    },
    {
      id: "email",
      label: "Email Address",
      type: "email",
      placeholder: "john@company.com",
      autocomplete: "email",
    },
  ],
  optional: [
    {
      id: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "+91 98765 43210",
      autocomplete: "tel",
    },
    {
      id: "subject",
      label: "Subject",
      type: "text",
      placeholder: "e.g. SOC 2 Implementation, Incident Response...",
      autocomplete: "off",
    },
  ],
  /* ⚠️ Message is always last and full-width — wired separately in JSX */
  message: {
    id: "message",
    label: "Message",
    placeholder:
      "Tell us about your organisation, the challenge you're facing, or what you'd like to explore together...",
    /* ⚙️ Textarea rows — controls default height */
    rows: 6,
  },
};

/* Office info panel */
const OFFICE = {
  label: "Head Office",
  name: "SecurWires Technologies & Services LLP",
  address: ["SecurWires Technologies & Services LLP", 
    "Office No. 501, 5th Floor, Shivam IT Park,",
    "Plot No. A-198, Road No. 16Z, Wagle Estate",
    "Thane(west)- 400604, Maharashtra, India"
  ],
  phone: ["+91-98190-08875", "+91-93213-85334", "+91-93727-77309"],
  email: ["info@securwires.com", "sales@securwires.com"],
  hours: "Mon – Sat, 9:00 AM – 6:00 PM IST",
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/securwires-technologies-and-services/posts/?feedView=all" },
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/+919819008875" },
  ],
};

/* ⚙️ What happens after form submit
   ⚠️ SUCCESS_MSG shown when API returns OK.
      ERROR_MSG shown on network/server failure.               */
const SUCCESS_MSG = "Thank you — we'll be in touch within one or two business days.";
const ERROR_MSG =
  "Something went wrong. Please email us directly at " + OFFICE.email;

/* ── Social icons (SVG) ──────────────────────────────────────
   ⚙️ Add more entries here if you add more socials to OFFICE  */
const SOCIAL_ICONS = {
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  whatsapp: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.215a.75.75 0 00.918.919l5.42-1.463A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 01-5.073-1.384l-.361-.214-3.754 1.013 1.025-3.648-.236-.374A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  ),
};

/* ============================================================
   FORM STATE & SUBMISSION LOGIC
   ⚠️ BACKEND INTEGRATION NOTES — read before wiring up:

   1. ENDPOINT: Change SUBMIT_URL to your real API endpoint.
      Currently points to a placeholder — form will fail until set.

   2. REQUEST FORMAT: The form submits JSON via POST with this shape:
      {
        name:    string  (required),
        email:   string  (required),
        message: string  (required),
        phone:   string  (optional, empty string if blank),
        subject: string  (optional, empty string if blank),
      }

   3. EXPECTED RESPONSE:
      Success → HTTP 200  (any 2xx works, body is ignored)
      Failure → HTTP 4xx/5xx → ERROR_MSG shown to user

   4. VALIDATION: Client-side validation runs before fetch.
      Server MUST also validate — never trust client-only validation.

   5. CSRF / AUTH: If your backend requires a CSRF token or
      Authorization header, add it inside the headers{} object
      in handleSubmit below. E.g:
      headers: { "X-CSRF-Token": getCsrfToken(), ... }

   6. HONEYPOT: A hidden "website" field is included in the form
      (display:none). Bots fill it; humans don't. Check on server:
      if (req.body.website) { return res.status(400).end(); }

   7. RATE LIMITING: Implement on your server. The frontend has
      no rate limiting — it relies entirely on the backend.

   8. EMAIL: After storing to DB, trigger a confirmation email
      to req.body.email and a notification to your team inbox.
   ============================================================ */

/* endpoint */
const SUBMIT_URL = "http://localhost:8000/api/about/contact-us"; 

/* ── Validation helpers ─────────────────────────────────────
   ⚠️ These run client-side only. Mirror them on your server.  */ 
const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = "Please enter your full name.";
  if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Please enter a valid email address.";
  if (!fields.message.trim() || fields.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters.";
  return errors;
};

/* ── Main page component ─────────────────────────────────── */
export default function ContactUs() {
  /* Form field state — keys match OFFICE field ids + message */  
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });

  /* UI state */
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  /*net status: "idle" | "submitting" | "success" | "error" */
  const [touched, setTouched] = useState({});
  /* touched: tracks which fields have been blurred (for inline errors) */

  const formRef = useRef(null);
  const pageRef = useRef(null);

  /* ── Scroll reveal ─────────────────────────────────────── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    pageRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── Field change handler ──────────────────────────────── */
  const onChange = (id, val) => {
    setFields((prev) => ({ ...prev, [id]: val }));
    /* Clear error as user types after having touched the field */
    if (touched[id]) {
      const newErrors = validate({ ...fields, [id]: val });
      setErrors((prev) => ({ ...prev, [id]: newErrors[id] }));
    }
  };

  /* ── Blur handler — marks field as touched ─────────────── */
  const onBlur = (id) => {
    setTouched((prev) => ({ ...prev, [id]: true }));
    const newErrors = validate(fields);
    setErrors((prev) => ({ ...prev, [id]: newErrors[id] }));
  };

  /* ── Submit ──────────────────────────────────────────────*/
  const handleSubmit = async (e) => {
    e.preventDefault();

    /* Mark all required fields touched so errors show */
    setTouched({ name: true, email: true, message: true });

    /* Client-side validation */
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    /* ✨ Honeypot check — abort silently if bot filled hidden field */
    if (fields.website) return;

    setStatus("submitting");

    try {
      const res = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        /* ⚠️ Payload shape — update SUBMIT_URL server to expect this */
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          phone: fields.phone.trim() || "",
          subject: fields.subject.trim() || "",
          /* ⚠️ Do NOT send the honeypot field to your server */
        }),
      });

      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      setStatus("success");

      setFields({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        website: "",
      });
      setTouched({});
      setErrors({});
    } catch (err) {
      console.error("[Contact form]", err);
      setStatus("error");
    }
  };

  return (
    <>
      <main className="cp-page" ref={pageRef}>
        {/* ── Page hero banner ───────────────────────────────── */}
        <div className="cp-hero">
          {/* ✨ Ambient glow blob behind heading */}
          <div className="cp-hero__glow" aria-hidden="true" />
          <div className="container cp-hero__inner">
            <span className="section-label reveal">{PAGE_HERO.label}</span>
            <h1 className="cp-hero__heading reveal delay-1">
              {PAGE_HERO.heading[0]}
              <br />
              <em className="cp-hero__heading--accent">
                {PAGE_HERO.heading[1]}
              </em>
            </h1>
            <p className="cp-hero__sub reveal delay-2">{PAGE_HERO.sub}</p>

            {/* ✨ Decorative line — unique to secondary pages */}
            <div className="cp-hero__rule reveal delay-3" aria-hidden="true">
              <span className="cp-hero__rule-dot" />
              <span className="cp-hero__rule-line" />
              <span className="cp-hero__rule-dot" />
            </div>
          </div>
        </div>

        {/* ── Main content: form left, office right ──────────── */}
        <div className="container cp-body">
          {/* ── LEFT: Contact form ──────────────────────────── */}
          <div className="cp-form-col reveal delay-1">
            <div className="cp-form-card">
              <div className="cp-form-card__header">
                <h2 className="cp-form-card__title">Send us a message</h2>
                <p className="cp-form-card__sub">
                  We typically respond within one business day.
                </p>
              </div>

              {/* ── Success / Error states ────────────────────
                  ✨ Replaces the form on success.
                  ⚠️ On error the form stays visible below the banner. */}
              {status === "success" ? (
                <div className="cp-success" role="alert" aria-live="polite">
                  <div className="cp-success__icon" aria-hidden="true">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="cp-success__msg">{SUCCESS_MSG}</p>
                  <button
                    className="cp-success__reset"
                    onClick={() => setStatus("idle")}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* ── Form ──────────────────────────────────── */
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate /* ⚠️ We handle validation in JS */
                  aria-label="Contact form"
                  className="cp-form"
                >
                  {/* ✨ Honeypot field — visually hidden, never shown
                      ⚠️ DO NOT use display:none — some bots detect that.
                         Use CSS to hide it off-screen instead (see CSS). */}
                  <input
                    type="text"
                    name="website"
                    id="website"
                    value={fields.website}
                    onChange={(e) => onChange("website", e.target.value)}
                    className="cp-honeypot"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                  />

                  {/* ── Error banner ──────────────────────────── */}
                  {status === "error" && (
                    <div className="cp-error-banner" role="alert">
                      {ERROR_MSG}
                    </div>
                  )}

                  {/* ── Required fields row (name + email) ───── */}
                  <div className="cp-field-row">
                    {FORM_FIELDS.required.map((f) => (
                      <div
                        key={f.id}
                        className={`cp-field${errors[f.id] && touched[f.id] ? " cp-field--error" : ""}`}
                      >
                        <label htmlFor={f.id} className="cp-field__label">
                          {f.label}
                          <span className="cp-field__req" aria-label="required">
                            {" "}
                            *
                          </span>
                        </label>
                        <input
                          id={f.id}
                          name={f.id}
                          type={f.type}
                          placeholder={f.placeholder}
                          autoComplete={f.autocomplete}
                          value={fields[f.id]}
                          onChange={(e) => onChange(f.id, e.target.value)}
                          onBlur={() => onBlur(f.id)}
                          className="cp-field__input"
                          aria-required="true"
                          aria-describedby={
                            errors[f.id] ? `${f.id}-err` : undefined
                          }
                          aria-invalid={!!(errors[f.id] && touched[f.id])}
                        />
                        {errors[f.id] && touched[f.id] && (
                          <span
                            id={`${f.id}-err`}
                            className="cp-field__error"
                            role="alert"
                          >
                            {errors[f.id]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* ── Optional fields row (phone + subject) ─── */}
                  <div className="cp-field-row">
                    {FORM_FIELDS.optional.map((f) => (
                      <div key={f.id} className="cp-field">
                        <label htmlFor={f.id} className="cp-field__label">
                          {f.label}
                          <span className="cp-field__opt"> (optional)</span>
                        </label>
                        <input
                          id={f.id}
                          name={f.id}
                          type={f.type}
                          placeholder={f.placeholder}
                          autoComplete={f.autocomplete}
                          value={fields[f.id]}
                          onChange={(e) => onChange(f.id, e.target.value)}
                          className="cp-field__input"
                          aria-required="false"
                        />
                      </div>
                    ))}
                  </div>

                  {/* ── Message textarea (full width) ─────────── */}
                  <div
                    className={`cp-field${errors.message && touched.message ? " cp-field--error" : ""}`}
                  >
                    <label htmlFor="message" className="cp-field__label">
                      {FORM_FIELDS.message.label}
                      <span className="cp-field__req" aria-label="required">
                        {" "}
                        *
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder={FORM_FIELDS.message.placeholder}
                      rows={FORM_FIELDS.message.rows}
                      value={fields.message}
                      onChange={(e) => onChange("message", e.target.value)}
                      onBlur={() => onBlur("message")}
                      className="cp-field__input cp-field__textarea"
                      aria-required="true"
                      aria-describedby={
                        errors.message ? "message-err" : undefined
                      }
                      aria-invalid={!!(errors.message && touched.message)}
                    />
                    {errors.message && touched.message && (
                      <span
                        id="message-err"
                        className="cp-field__error"
                        role="alert"
                      >
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* ── Submit ────────────────────────────────── */}
                  <button
                    type="submit"
                    className={`cp-submit${status === "submitting" ? " cp-submit--loading" : ""}`}
                    disabled={status === "submitting"}
                    aria-busy={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <span
                          className="cp-submit__spinner"
                          aria-hidden="true"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="cp-form__disclaimer">
                    By submitting, you agree to our{" "}
                    <a href="/privacy" className="cp-form__link">
                      Privacy Policy
                    </a>
                    . We never share your data with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* ── RIGHT: Office info ──────────────────────────── */}
          <div className="cp-info-col reveal delay-2">
            {/* ✨ Office card */}
            <div className="cp-info-card">
              <span className="cp-info-card__label">{OFFICE.label}</span>
              <h3 className="cp-info-card__name">{OFFICE.name}</h3>

              {/* Address */}
              <div className="cp-info-item">
                <div className="cp-info-item__icon" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <address className="cp-info-item__content">
                  {OFFICE.address.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < OFFICE.address.length - 1 && <br />}
                    </span>
                  ))}
                </address>
              </div>

              {/* Phone */}
              <div className="cp-info-item">
                <div className="cp-info-item__icon" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012 .9h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.77a16 16 0 006.15 6.15l1.23-1.23a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div className="cp-info-item__stack">
                  {OFFICE.phone.map((phone, i) => (
                    <a
                      key={i}
                      className="cp-info-item__link"
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="cp-info-item">
                <div className="cp-info-item__icon" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="cp-info-item__stack">
                  {OFFICE.email.map((email, i) => (
                    <a
                      key={i}
                      className="cp-info-item__link"
                      href={`mailto:${email}`}
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="cp-info-item">
                <div className="cp-info-item__icon" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="cp-info-item__text">{OFFICE.hours}</span>
              </div>

              {/* Divider */}
              <div className="cp-info-card__divider" aria-hidden="true" />

              {/* Socials */}
              <div className="cp-info-socials">
                <span className="cp-info-socials__label">Connect with us</span>
                <div className="cp-info-socials__row">
                  {OFFICE.socials.map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      className={`cp-social cp-social--${s.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                    >
                      {SOCIAL_ICONS[s.id]}
                      <span className="cp-social__label">{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ✨ Response time badge */}
            <div className="cp-response-badge reveal delay-3">
              <span className="cp-response-badge__dot" aria-hidden="true" />
              <span>
                We typically respond within <strong>1 business day</strong>
              </span>
            </div>
          </div>
        </div>
        {/* /cp-body */}
      </main>
    </>
  );
};
