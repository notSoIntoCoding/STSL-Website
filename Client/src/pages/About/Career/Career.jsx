
import { useState, useEffect, useRef } from "react";
import "./Career.css"

const CONFIG = {
  hero: {
    tag:     "Careers",
    heading: ["Join a Team That", "Secures What Matters."],
    sub:     "",
  },
  why: {
    label:   "Why Join Us",
    heading: "Lorem ipsum dolor sit amet, consectetur.",
    sub:     "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    pillars: [
      { symbol: "✦", title: "Lorem Ipsum One",   body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore." },
      { symbol: "◉", title: "Lorem Ipsum Two",   body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
      { symbol: "⬡", title: "Lorem Ipsum Three", body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
    ],
  },
  form: {
    heading:    "Apply Now",
    sub:        "Fill in the form below and we will get back to you within 3–5 business days.",
    positions:  [
      "Select a position",
      "Cybersecurity Analyst",
      "Senior Consultant",
      "Penetration Tester",
      "SOC Engineer",
      "Compliance Consultant",
      "Associate Consultant",
      "Developer",
      "Other / General Application",
    ],
    experience: [
      "Select experience level",
      "0–1 years (Fresher)",
      "1–3 years",
      "3–5 years",
      "5–8 years",
    ],
    acceptedFiles: ".pdf,.doc,.docx",
    maxFileSizeMB: 5,
  },
  successMsg: "Thank you for applying! We have received your application and will be in touch within 3–5 business days.",
  errorMsg:   "Something went wrong. Please try again or email us directly.",
};

/* ============================================================
   API ENDPOINT
   ⚠️ CHANGE THIS before going live.

   Backend route (Express + Multer example):
   ─────────────────────────────────────────
   const multer = require("multer");
   const upload = multer({ dest: "uploads/" });

   router.post("/api/careers/apply",
     upload.single("resume"),   // "resume" must match FormData key
     async (req, res) => {
       const { fullname, email, phone, position,
               linkedin, experience, message } = req.body;
       const resumeFile = req.file; // { path, mimetype, size, ... }

       // 1. Validate (mirror client-side rules)
       // 2. Move file to S3 / GCS / permanent storage
       // 3. Save record to DB
       // 4. Send confirmation email to applicant
       // 5. Send notification to HR
       res.json({ ok: true });
     }
   );

   ⚠️ Content-Type: multipart/form-data is set automatically
      by the browser when using FormData. Do NOT override it.
   ⚠️ Max file size: enforce on server too (multer limits option).
   ⚠️ Honeypot: if req.body.website is non-empty → reject silently.
   ============================================================ */
const SUBMIT_URL = "http://localhost:8000/api/about/carrers"; 

/* ── Client-side validation ──────────────────────────────── */
const validate = (fields) => {
  const e = {};
  if (!fields.fullname.trim())
    e.fullname = "Full name is required.";
  if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    e.email = "Please enter a valid email address.";
  if (!fields.message.trim() || fields.message.trim().length < 10)
    e.message = "Please write at least a short message.";
  if (!fields.resume)
    e.resume = "Please attach your resume (PDF, DOC, or DOCX).";
  if (fields.resume) {
    const ext = fields.resume.name.split(".").pop().toLowerCase();
    if (!["pdf","doc","docx"].includes(ext))
      e.resume = "Only PDF, DOC, or DOCX files are accepted.";
    if (fields.resume.size > CONFIG.form.maxFileSizeMB * 1024 * 1024)
      e.resume = `File must be under ${CONFIG.form.maxFileSizeMB}MB.`;
  }
  if (fields.linkedin && !/^https?:\/\/(www\.)?linkedin\.com/.test(fields.linkedin))
    e.linkedin = "Please enter a valid LinkedIn URL (https://linkedin.com/...).";
  return e;
};

/* ── Scroll reveal ───────────────────────────────────────── */
function useReveal(ref) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

/* ============================================================
   FIELD COMPONENT
   ⚙️ To add more text/email/tel/url inputs: call <Field />
      with the correct props inside the cr-row divs.
   ⚠️ For selects and textarea, build inline (see form body).
   ============================================================ */
function Field({ id, label, type="text", placeholder, autoComplete,
                 required, optional, value, error, touched, onChange, onBlur }) {
  return (
    <div className={`cr-field${error && touched ? " cr-field--error" : ""}`}>
      <label htmlFor={id} className="cr-label">
        {label}
        {required && <span className="cr-required" aria-label="required"> *</span>}
        {optional && <span className="cr-optional"> (optional)</span>}
      </label>
      <input
        id={id} name={id} type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        className={`cr-input${error && touched ? " cr-input--error" : ""}`}
        aria-required={!!required}
        aria-invalid={!!(error && touched)}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      {error && touched && (
        <span id={`${id}-err`} className="cr-field-error" role="alert">{error}</span>
      )}
    </div>
  );
}

/*  PAGE COMPONENT */
export default function CareersPage() {
  const pageRef    = useRef(null);
  const fileRef    = useRef(null);
  useReveal(pageRef);

  const [fields, setFields] = useState({
    fullname: "", email: "", phone: "", position: CONFIG.form.positions[0],
    linkedin: "", experience: CONFIG.form.experience[0],
    message: "", resume: null,
    website: "", /* ⚠️ honeypot — never show to user */
  });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});
  const [status,  setStatus]  = useState("idle");

  const change = (id, val) => {
    setFields(p => ({ ...p, [id]: val }));
    if (touched[id]) {
      const errs = validate({ ...fields, [id]: val });
      setErrors(p => ({ ...p, [id]: errs[id] }));
    }
  };

  const blur = (id) => {
    setTouched(p => ({ ...p, [id]: true }));
    setErrors(p => ({ ...p, [id]: validate(fields)[id] }));
  };

  const onFile = (e) => {
    const f = e.target.files[0] || null;
    change("resume", f);
    setTouched(p => ({ ...p, resume: true }));
    setErrors(p => ({ ...p, resume: validate({ ...fields, resume: f }).resume }));
  };

  const removeFile = (e) => {
    e.preventDefault();
    setFields(p => ({ ...p, resume: null }));
    if (fileRef.current) fileRef.current.value = "";
  };

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ fullname:true, email:true, message:true, resume:true,
                 linkedin: !!fields.linkedin });
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (fields.website) return; /* honeypot */

    setStatus("submitting");
    try {
      const body = new FormData();
      body.append("fullname",   fields.fullname.trim());
      body.append("email",      fields.email.trim());
      body.append("phone",      fields.phone.trim());
      body.append("position",   fields.position);
      body.append("linkedin",   fields.linkedin.trim());
      body.append("experience", fields.experience);
      body.append("message",    fields.message.trim());
      body.append("resume",     fields.resume);

      const res = await fetch(SUBMIT_URL, { method: "POST", body });
      if (!res.ok) throw new Error(res.status);

      setStatus("success");
      setFields({ fullname:"", email:"", phone:"",
        position: CONFIG.form.positions[0],
        linkedin:"", experience: CONFIG.form.experience[0],
        message:"", resume:null, website:"" });
      setTouched({}); setErrors({});
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      console.error("[Careers]", err);
      setStatus("error");
    }
  };

  return (
    <>
      <main className="cr-page" ref={pageRef}>

        {/* ══ 1. HERO ══════════════════════════════════════════ */}
        <section className="cr-hero">
          <div className="cr-hero__glow" aria-hidden="true" />
          <div className="container cr-hero__inner">
            <span className="cr-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="cr-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}<br />
              <em className="cr-hero__heading--accent">{CONFIG.hero.heading[1]}</em>
            </h1>
            <p className="cr-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
            <div className="cr-hero__rule reveal delay-3" aria-hidden="true">
              <span className="cr-hero__rule-dot" />
              <span className="cr-hero__rule-line" />
              <span className="cr-hero__rule-dot" />
            </div>
          </div>
          <div className="cr-hero__scrim" aria-hidden="true" />
        </section>

        {/* ══ 2. WHY JOIN US ═══════════════════════════════════ */}
        <section className="cr-why">
          <div className="container">
            <div className="cr-why__header reveal">
              <div>
                <span className="section-label">{CONFIG.why.label}</span>
                <h2 className="cr-why__heading">{CONFIG.why.heading}</h2>
              </div>
              <p className="cr-why__sub">{CONFIG.why.sub}</p>
            </div>
            <div className="cr-pillars">
              {CONFIG.why.pillars.map((p, i) => (
                <div key={i} className="cr-pillar reveal"
                     style={{ "--delay": `${0.08 + i * 0.08}s` }}>
                  <span className="cr-pillar__sym" aria-hidden="true">{p.symbol}</span>
                  <h3 className="cr-pillar__title">{p.title}</h3>
                  <p  className="cr-pillar__body">{p.body}</p>
                  <span className="cr-pillar__line" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 3. APPLICATION FORM ══════════════════════════════ */}
        <section className="cr-form-section">
          <div className="cr-form-section__glow" aria-hidden="true" />
          <div className="container">

            {/* Success */}
            {status === "success" ? (
              <div className="cr-success reveal">
                <div className="cr-success__icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="1.8"
                       strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <p className="cr-success__msg">{CONFIG.successMsg}</p>
                <button className="cr-success__reset" onClick={() => setStatus("idle")}>
                  Submit another application
                </button>
              </div>
            ) : (

              <form className="cr-form" onSubmit={submit} noValidate
                    aria-label="Job application form">

            <div className="cr-form-header reveal">
              <h2 className="cr-form-heading">{CONFIG.form.heading}</h2>
              <p  className="cr-form-sub">{CONFIG.form.sub}</p>
            </div>
                {/* ✨ Honeypot — visually hidden, NOT display:none */}
                <input type="text" name="website" id="cr-hp"
                       value={fields.website}
                       onChange={e => change("website", e.target.value)}
                       className="cr-honeypot" tabIndex={-1}
                       aria-hidden="true" autoComplete="off" />

                {/* Error banner */}
                {status === "error" && (
                  <div className="cr-error-banner" role="alert">{CONFIG.errorMsg}</div>
                )}

                {/* Row 1 — Full Name + Email */}
                <div className="cr-row">
                  <Field id="fullname" label="Full Name" placeholder="John Smith"
                    autoComplete="name" required
                    value={fields.fullname} error={errors.fullname} touched={touched.fullname}
                    onChange={v => change("fullname", v)} onBlur={() => blur("fullname")} />
                  <Field id="email" label="Email Address" type="email"
                    placeholder="john@company.com" autoComplete="email" required
                    value={fields.email} error={errors.email} touched={touched.email}
                    onChange={v => change("email", v)} onBlur={() => blur("email")} />
                </div>

                {/* Row 2 — Phone + Position */}
                <div className="cr-row">
                  <Field id="phone" label="Phone Number" type="tel"
                    placeholder="+91 98765 43210" autoComplete="tel" optional
                    value={fields.phone}
                    onChange={v => change("phone", v)} />
                  <div className="cr-field">
                    <label htmlFor="position" className="cr-label">
                      Position <span className="cr-optional">(optional)</span>
                    </label>
                    <select id="position" name="position" className="cr-input cr-select"
                            value={fields.position}
                            onChange={e => change("position", e.target.value)}>
                      {CONFIG.form.positions.map((o, i) => (
                        <option key={i} value={o} disabled={i === 0}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3 — LinkedIn + Experience */}
                <div className="cr-row">
                  <Field id="linkedin" label="LinkedIn Profile" type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    autoComplete="url" optional
                    value={fields.linkedin} error={errors.linkedin} touched={touched.linkedin}
                    onChange={v => change("linkedin", v)} onBlur={() => blur("linkedin")} />
                  <div className="cr-field">
                    <label htmlFor="experience" className="cr-label">
                      Years of Experience <span className="cr-optional">(optional)</span>
                    </label>
                    <select id="experience" name="experience" className="cr-input cr-select"
                            value={fields.experience}
                            onChange={e => change("experience", e.target.value)}>
                      {CONFIG.form.experience.map((o, i) => (
                        <option key={i} value={o} disabled={i === 0}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Cover Letter — full width */}
                <div className="cr-field">
                  <label htmlFor="message" className="cr-label">
                    Cover Letter / Message <span className="cr-required" aria-label="required"> *</span>
                  </label>
                  <textarea id="message" name="message" rows={5}
                    placeholder="Tell us about yourself, your experience, and why you would like to join us..."
                    className={`cr-input cr-textarea${errors.message && touched.message ? " cr-input--error" : ""}`}
                    value={fields.message}
                    onChange={e => change("message", e.target.value)}
                    onBlur={() => blur("message")}
                    aria-required="true"
                    aria-invalid={!!(errors.message && touched.message)}
                    aria-describedby={errors.message ? "message-err" : undefined} />
                  {errors.message && touched.message && (
                    <span id="message-err" className="cr-field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Resume upload — full width
                    ⚠️ File is sent via FormData as multipart/form-data.
                       Your server needs multer or equivalent.           */}
                <div className={`cr-field${errors.resume && touched.resume ? " cr-field--error" : ""}`}>
                  <label htmlFor="resume" className="cr-label">
                    Resume / CV <span className="cr-required" aria-label="required"> *</span>
                  </label>

                  {/* ✨ Styled drop zone — clicking it triggers hidden input */}
                  <label htmlFor="resume"
                    className={`cr-file-zone${fields.resume ? " cr-file-zone--has-file" : ""}${errors.resume && touched.resume ? " cr-file-zone--error" : ""}`}>
                    {fields.resume ? (
                      <div className="cr-file-selected">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="1.5"
                             strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                          <polyline points="14 2 14 8 20 8"/>
                        </svg>
                        <span className="cr-file-name">{fields.resume.name}</span>
                        <span className="cr-file-size">
                          {(fields.resume.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                        <button type="button" className="cr-file-remove"
                                onClick={removeFile} aria-label="Remove file">✕</button>
                      </div>
                    ) : (
                      <div className="cr-file-prompt">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="1.5"
                             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="16 16 12 12 8 16"/>
                          <line x1="12" y1="12" x2="12" y2="21"/>
                          <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
                        </svg>
                        <span className="cr-file-prompt__text">
                          Drop your resume here or{" "}
                          <span className="cr-file-prompt__browse">browse</span>
                        </span>
                        <span className="cr-file-prompt__hint">
                          PDF, DOC, DOCX — max {CONFIG.form.maxFileSizeMB}MB
                        </span>
                      </div>
                    )}
                  </label>

                  <input id="resume" ref={fileRef} type="file" name="resume"
                         accept={CONFIG.form.acceptedFiles}
                         className="cr-file-hidden"
                         onChange={onFile}
                         onBlur={() => setTouched(p => ({ ...p, resume: true }))}
                         aria-required="true"
                         aria-describedby={errors.resume ? "resume-err" : undefined} />

                  {errors.resume && touched.resume && (
                    <span id="resume-err" className="cr-field-error" role="alert">
                      {errors.resume}
                    </span>
                  )}
                </div>

                {/* Submit */}
                <div className="cr-submit-row">
                  <button type="submit"
                    className={`cr-submit${status === "submitting" ? " cr-submit--loading" : ""}`}
                    disabled={status === "submitting"}
                    aria-busy={status === "submitting"}>
                    {status === "submitting" ? (
                      <><span className="cr-spinner" aria-hidden="true" /> Submitting…</>
                    ) : (
                      <>Submit Application
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2"
                             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                          <polyline points="12 5 19 12 12 19"/>
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="cr-disclaimer">
                    By submitting, you agree to our{" "}
                    <a href="/legal/privacyPolicy" className="cr-disclaimer__link">Privacy Policy</a>.
                    Your data is used only for this application.
                  </p>
                </div>

              </form>
            )}
          </div>
        </section>
      </main>

    </>
  );
}
