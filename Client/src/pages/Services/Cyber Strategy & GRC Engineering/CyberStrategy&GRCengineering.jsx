import { useState, useEffect, useRef } from "react";
import "../Services.css";

/* */
const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Strategy & Architecture",
    heading: ["Enterprise Governance meets", "Architectural security"],
    sub: "SecurWires designs, audits, and implements enterprise security architectures across Network, Application, Platform, Datacenter, and Cloud environments. We align board-level GRC with technical execution, eliminating perimeter vulnerabilities and enabling business growth.",
    bgClass: "hero--services",
  },

  /* ── 2. WHY IT MATTERS ──────────────────────────────────── */
  whyMatters: {
    label: "Risk & Impact Analysis",
    heading: "Quantifying modern enterprise vulnerabilities",
    wide: {
      tag: "Global Breach Economics",
      title: "Financial impact of infrastructure vulnerabilities",
      body: "Unaligned security architectures and legacy perimeter loopholes significantly elevate enterprise financial and operational exposure during a security incident.",
      stat: { value: "₹40.83 crore", label: "Average breach cost in 2024" },
    },

    verticals: [
      {
        tag: "Threat Containment",
        title: "Extended mean time to identify",
        body: "Complex hybrid cloud ecosystems without unified GRC oversight delay threat detection and response.",
        stat: {
          value: "268",
          label: "Days average time to identify and contain a breach",
        },
      },
      {
        tag: "Scope Optimization",
        title: "Audit Lead Time Reduction",
        body: "Environment micro-segmentation and CIS Benchmark hardening drastically cut compliance readiness timelines.",
        stat: { value: "60%", label: "Faster enterprise audit readiness" },
      },
    ],
  },

  /* ── 3. HOW WE HELP ── */
  howWeHelp: {
    label: "Execution Framework",
    heading: "5-Step Architecture & Strategy Lifecycle",
    sub: "A structured, risk-driven methodology engineered to align executive governance with operational system hardening.",

    steps: [
      {
        num: "01",
        title: "Scope & vulnerability discovery",
        body: "Conducts deep-dive risk assessments, threat modeling, and asset mapping across legacy and cloud environments.  ",
        tags: ["Risk Modeling,", "Gap Analysis", "Threat Identification"],
      },
      {
        num: "02",
        title: "Enterprise security blueprints",
        body: "Designs zero-trust network boundaries, data privacy controls, and unified GRC framework mappings.",
        tags: [
          "Zero-Trust Architecture",
          "Network Segmentation",
          "GRC Mapping",
        ],
      },
      {
        num: "03",
        title: "Technology & policy hardening",
        body: "Executes CIS Benchmark server hardening, closes unhandled open ports, and deploys secure SOPs.  ",
        tags: ["API security", "Port hardening", "CIS benchmarks"],
      },
      {
        num: "04",
        title: "Continuous threat & evidence tracking",
        body: "Integrates continuous risk monitoring and real-time evidence ingestion via centralized portal ecosystems.",
        tags: ["Evidence Ingestion", "Audit", "Continuous Monitoring"],
      },
      {
        num: "05",
        title: "Incident governance & remediation",
        body: "Deploys active containment playbooks, conducts digital forensics, and maintains continuous certification readiness.  ",
        tags: [
          "Incident Response",
          "Forensics",
          "Recovery Planning",
          "Forensic Analysis",
        ],
      },
    ],
  },

  /* ── 4. BUSINESS IMPACT —--------──── */
  businessImpact: {
    label: "Core Capabilities",
    heading: "Comprehensive Security Architecture & Advisory",
    sub: "Targeted domain expertise built to secure complex digital infrastructure and simplify multi-framework compliance.",
    /*  */
    outcomes: [
      {
        stat: "3.4× Faster",
        title: "Compliance Readiness",
        body: "Bridges board-level governance with operational execution by creating scalable risk registers and executive roadmaps.",
      },
      {
        stat: "DevSecOps",
        title: "Application & Platform Hardening",
        body: "Conducts VAPT and code-level reviews across microservices and digital banking engines to prevent unauthorized access.",
      },
      {
        stat: "4 Frameworks",
        title: "Unified Compliance Architecture",
        body: "Consolidates PCI DSS, ISO 27001, SOC 2, and privacy mandates into a single evidence collection workflow.",
      },
      {
        stat: "Multi-Cloud",
        title: "Zero-Trust Architecture",
        body: "Secures AWS, Azure, GCP, and hybrid datacenters against zero-day threats using CIS SecureSuite hardening standards",
      },
    ],
  },

  cta: {
    tag: "Talk to us for a",
    heading: "Secure Tomorrow",
    sub: "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn: { label: "Contact Us", href: "/about/contact-us" },
  },
};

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

/*    PAGE COMPONENT */
export default function CyberStratergy() {
  const pageRef = useRef(null);
  const [openStep, setOpenStep] = useState(0);
  useReveal(pageRef);

  return (
    <>
      <main className="sv-page" ref={pageRef}>
        {/* 1. HERO — */}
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

        {/* Cards*/}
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
              {/* ✨ Stat block on the right */}
              <div className="sv-wide-card__stat">
                <span className="sv-wide-card__stat-value">
                  {CONFIG.whyMatters.wide.stat.value}
                </span>
                <span className="sv-wide-card__stat-label">
                  {CONFIG.whyMatters.wide.stat.label}
                </span>
              </div>
            </div>

            {/* Two vertical cards */}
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

        {/*  */}
        <section className="sv-help">
          <div className="container">
            <div className="sv-help__header reveal">
              <span className="section-label">{CONFIG.howWeHelp.label}</span>
              <h2 className="sv-help__heading">{CONFIG.howWeHelp.heading}</h2>
              <p className="sv-help__sub">{CONFIG.howWeHelp.sub}</p>
            </div>

            <div className="sv-steps reveal delay-2">
              {/* ✨ Vertical spine line behind the numbers */}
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
                      {/* Number node on the spine */}
                      <span className="sv-step__num" aria-hidden="true">
                        {step.num}
                      </span>

                      <span className="sv-step__title">{step.title}</span>

                      {/* Plus/minus toggle */}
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

                    {/* Expandable panel */}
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

        {/* */}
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
              {/* ✨ Central spine line */}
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
          {/* ✨ Animated background mesh */}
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
