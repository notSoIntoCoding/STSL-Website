import { useState, useEffect, useRef } from "react";
import "../Services.css";

/* */
const CONFIG = {
  /* ── 1. HERO ─ */
  hero: {
    tag: "Offensive Security",
    heading: ["Comprehensive ", "penetration testing & application security"],
    sub: "SecurWires delivers deep-dive Vulnerability Assessment and Penetration Testing (VAPT) across infrastructure, networks, web, mobile and APIs environments. We identify exploit vectors, verify code security, and eliminate application flaws before cybercriminals can exploit them",
    bgClass: "hero--services",
  },

  /* ── 2. WHY IT MATTERS  */
  whyMatters: {
    label: "Threat Exposure Analysis",
    heading: "Assessing the impact of application and edge vulnerabilities",
    wide: {
      tag: "Unpatched Flaws & Zero-Days",
      title: "Financial & reputational cost of unpatched VAPT exposures",
      body: "Undetected code vulnerabilities, broken authentication, and exposed APIs across modern application stacks create immediate vectors for unauthorized data exfiltration and ransomware attacks.",
      stat: { value: "80%+", label: "applications & APIs contain security vulnerabilities" },
    },
    verticals: [
      {
        tag: "Codebase exposure",
        title: "Vulnerabilities hidden in third-party code libraries",
        body: "Modern applications relying on third-party libraries and open-source dependencies introduce silent supply chain vulnerabilities.",
        stat: { value: "76%", label: "Third-party code bases contain unpatched vulnerabilities" },
      },
      {
        tag: "Rapid patching",
        title: "Accelerated vulnerability patching execution speed",
        body: "Hands-on technical remediation playbooks and code fix verification significantly accelerate patch deployment timelines.",
        stat: { value: "3.4x", label: "Faster vulnerability remediation turnaround" },
      },
    ],
  },

  /* ── 3. HOW WE HELP  ── */
  howWeHelp: {
    label: "Penetration testing lifecycle",
    heading: "Capabilities & Approach",
    sub: "5-Step VAPT & Application Testing Methodology",

    steps: [
      {
        num: "01",
        title: "Discovery & surface mapping",
        body: "Maps digital assets, inspects network boundaries, and identifies public-facing endpoints across cloud and on-premise infrastructure.",
        tags: ["Endpoint Mapping", "Asset Discovery"],
      },
      {
        num: "02",
        title: "System vulnerability analysis & logic modeling",
        body: " Designs custom attack scenarios, identifies business logic flaw pathways, and maps SAST/DAST/IAST testing strategies.  ",
        tags: ["Threat Modeling", "AST/DAST Strategy", "API Vulnerability Mapping"],
      },
      {
        num: "03",
        title: "Active VAPT & Secure code review",
        body: "Executes line-by-line manual code reviews, ethical hacking exploits, and automated scanner validations to uncover vulnerabilities.  ",
        tags: ["API Exploitation", "Code Review", "Ethical Hacking"],
      },
      {
        num: "04",
        title: "Verification & patch testing",
        body: "Conducts re-testing and rescanning alongside your engineering teams to verify that identified vulnerabilities are fully patched.",
        tags: ["Patch Confirmation", "Developer Verification", "Rescanning Validation"],
      },
      {
        num: "05",
        title: "Technical reporting & executive briefing",
        body: "Issues comprehensive VAPT reports, executive summaries, and developer remediation playbooks to satisfy regulatory and auditor mandates.",
        tags: ["Incident Response", "VAPT Certificate", "Executive Report "],
      },
    ],
  },

  /* ── 4. BUSINESS IMPACT ──── */
  businessImpact: {
    label: "Testing Disciplines",
    heading: "Comprehensive VAPT & security engineering services",
    sub: " End-to-end security testing capabilities engineered to secure web platforms, mobile apps, APIs, and cloud infrastructure.",

    outcomes: [
      {
        stat: "",
        title: "Network VAPT & wireless perimeter testing",
        body: "Evaluates firewalls, internal/external subnets, wireless networks, and micro-segmentation to eliminate open server ports and unauthorized access points.",
      },
      {
        stat: "",
        title: "Application security testing & secure code review",
        body: "Combines SAST, DAST, IAST, and line-by-line manual source code reviews to patch OWASP Top 10 vulnerabilities and logic flaws.",
      },
      {
        stat: "",
        title: "Cloud infrastructure & API vulnerability assessment",
        body: "Audits multi-tenant cloud environments, microservices, and third-party API integrations to prevent token forgery and data leaks.",
      },
      {
        stat: "",
        title: "Third-Party Component & Supply Chain Risk Testing",
        body: "Tracks open-source libraries, analyzes software supply chain dependencies, and verifies authentication and session management security.",
      },
    ],
  },
    cta: {
    tag:     "Talk to us for a",
    heading: "Secure Tomorrow",
    sub:     "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn:     { label: "Contact Us", href: "/aboutu/contact-us" },
  },
};

/* ── Scroll reveal hook ──────────────────────────────────── */
function useReveal(ref) {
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
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

/* PAGE COMPONENT*/
export default function Testing_VAPT() {
  const pageRef = useRef(null);
  const [openStep, setOpenStep] =
    useState(0); 
  useReveal(pageRef);

  return (
    <>
      <main className="sv-page" ref={pageRef}>
        {/*  1. HERO —  */}
        <section className={`sv-hero ${CONFIG.hero.bgClass}`}>
          <div className="sv-hero__glow" aria-hidden="true" />
          <div className="container sv-hero__inner">
            <span className="sv-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="sv-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}
              <br />
              <em className="sv-hero__heading--accent">
                {CONFIG.hero.heading[1]}
              </em>
            </h1>
            <p className="sv-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
            <div className="sv-hero__rule reveal delay-3" aria-hidden="true">
              <span className="sv-hero__rule-dot" />
              <span className="sv-hero__rule-line" />
              <span className="sv-hero__rule-dot" />
            </div>
          </div>
          <div className="sv-hero__scrim" aria-hidden="true" />
        </section>

        {/*  2. WHY IT MATTERS */}
        <section className="sv-why">
          <div className="container">
            <div className="sv-why__header reveal">
              <span className="section-label">{CONFIG.whyMatters.label}</span>
              <h2 className="sv-why__heading">{CONFIG.whyMatters.heading}</h2>
            </div>

            {/* Wide card */}
            <div className="sv-wide-card reveal delay-1">
              <div className="sv-wide-card__bar" aria-hidden="true" />
              <div className="sv-wide-card__content">
                <span className="sv-wide-card__tag">
                  {CONFIG.whyMatters.wide.tag}
                </span>
                <h3 className="sv-wide-card__title">
                  {CONFIG.whyMatters.wide.title}
                </h3>
                <p className="sv-wide-card__body">
                  {CONFIG.whyMatters.wide.body}
                </p>
              </div>
              <div className="sv-wide-card__stat">
                <span className="sv-wide-card__stat-value">
                  {CONFIG.whyMatters.wide.stat.value}
                </span>
                <span className="sv-wide-card__stat-label">
                  {CONFIG.whyMatters.wide.stat.label}
                </span>
              </div>
            </div>

            <div className="sv-vert-row">
              {CONFIG.whyMatters.verticals.map((v, i) => (
                <div
                  key={i}
                  className="sv-vert-card reveal"
                  style={{ "--delay": `${0.1 + i * 0.08}s` }}
                >
                  <span className="sv-vert-card__wm" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="sv-vert-card__tag">{v.tag}</span>
                  <h3 className="sv-vert-card__title">{v.title}</h3>
                  <p className="sv-vert-card__body">{v.body}</p>
                  <div className="sv-vert-card__stat">
                    <span className="sv-vert-card__stat-value">
                      {v.stat.value}
                    </span>
                    <span className="sv-vert-card__stat-label">
                      {v.stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. HOW WE HELP  */}
        <section className="sv-help">
          <div className="container">
            <div className="sv-help__header reveal">
              <span className="section-label">{CONFIG.howWeHelp.label}</span>
              <h2 className="sv-help__heading">{CONFIG.howWeHelp.heading}</h2>
              <p className="sv-help__sub">{CONFIG.howWeHelp.sub}</p>
            </div>

            <div className="sv-steps reveal delay-2">
              <div className="sv-steps__spine" aria-hidden="true" />

              {CONFIG.howWeHelp.steps.map((step, i) => {
                const isOpen = openStep === i;
                return (
                  <div
                    key={i}
                    className={`sv-step${isOpen ? " sv-step--open" : ""}`}
                  >
                    <button
                      className="sv-step__row"
                      onClick={() => setOpenStep(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`sv-step-panel-${i}`}
                    >
                      <span className="sv-step__num" aria-hidden="true">
                        {step.num}
                      </span>

                      <span className="sv-step__title">{step.title}</span>
                      <span className="sv-step__toggle" aria-hidden="true">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line
                            x1="5"
                            y1="12"
                            x2="19"
                            y2="12"
                            className="sv-step__toggle-h"
                          />
                          <line
                            x1="12"
                            y1="5"
                            x2="12"
                            y2="19"
                            className="sv-step__toggle-v"
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={`sv-step-panel-${i}`}
                      className="sv-step__panel"
                      style={{ maxHeight: isOpen ? "240px" : "0px" }}
                    >
                      <div className="sv-step__panel-inner">
                        <p className="sv-step__body">{step.body}</p>
                        <div className="sv-step__tags">
                          {step.tags.map((t) => (
                            <span key={t} className="sv-step__tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. BUSINESS IMPACT  */}
        <section className="sv-impact">
          <div className="sv-impact__glow" aria-hidden="true" />
          <div className="container">
            <div className="sv-impact__header reveal">
              <span className="section-label">
                {CONFIG.businessImpact.label}
              </span>
              <h2 className="sv-impact__heading">
                {CONFIG.businessImpact.heading}
              </h2>
              <p className="sv-impact__sub">{CONFIG.businessImpact.sub}</p>
            </div>

            <div className="sv-outcomes">
              <div className="sv-outcomes__spine" aria-hidden="true" />

              {CONFIG.businessImpact.outcomes.map((o, i) => (
                <div
                  key={i}
                  className={`sv-outcome${i % 2 === 0 ? " sv-outcome--left" : " sv-outcome--right"} reveal`}
                  style={{ "--delay": `${0.08 + i * 0.1}s` }}
                >
                  {/* Spine node */}
                  <span className="sv-outcome__node" aria-hidden="true" />

                  <div className="sv-outcome__card">
                    <span className="sv-outcome__stat">{o.stat}</span>
                    <h3 className="sv-outcome__title">{o.title}</h3>
                    <p className="sv-outcome__body">{o.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-cta-strip">
          <div className="ip-cta-strip__bg" aria-hidden="true" />

          <div className="container ip-cta-strip__inner reveal">
            <div className="ip-cta-strip__text">
              <span className="ip-cta-strip__tag">{CONFIG.cta.tag}</span>
              <h2 className="ip-cta-strip__heading">{CONFIG.cta.heading}</h2>
              <p className="ip-cta-strip__sub">{CONFIG.cta.sub}</p>
            </div>

            <a href={CONFIG.cta.btn.href} className="ip-cta-strip__btn">
              {CONFIG.cta.btn.label}
              <svg
                width="16"
                height="16"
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
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
