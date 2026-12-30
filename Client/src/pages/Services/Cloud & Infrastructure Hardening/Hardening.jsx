import { useState, useEffect, useRef } from "react";
import "../Services.css";

/* */
const CONFIG = {
  /* ── 1. HERO ─ */
  hero: {
    tag: "Cloud Defense",
    heading: ["Multi-Cloud security &", "infrastructure hardening"],
    sub: "SecurWires delivers comprehensive multi-cloud security, container hardening, and infrastructure defense across cloud platforms. We eliminate misconfigurations, enforce zero-trust IAM boundaries, and secure modern cloud-native environments.",
    bgClass: "hero--services",
  },

  /* ── 2. WHY IT MATTERS  */
  whyMatters: {
    label: "Cloud Threat Analysis",
    heading: "Measuring Multi-Cloud Security Exposure Factors",
    wide: {
      tag: "Cloud Misconfigurations",
      title: "Risk exposure from unsecured Multi-Cloud environments",
      body: "Unsecured cloud storage buckets, over-privileged IAM roles, and unpatched server ports across multi-tenant architectures create immediate pathways for unauthorized data exfiltration and compliance failure.",
      stat: { value: "90%+", label: "Organizations experience cloud security incidents due to configuration drift" },
    },
    verticals: [
      {
        tag: "Container vulnerabilities",
        title: "Unmitigated Vulnerabilities in Microservice Containers",
        body: "Unmonitored container registries and loose Kubernetes RBAC configurations introduce critical zero-day pathways into production.  ",
        stat: { value: "70+ Vulnerabilities ", label: "found on average in un-scanned base container images" },
      },
      {
        tag: "Compliance scope reduction",
        title: "Re-Engineering cloud environments for compliance",
        body: "Isolating cardholder data environments (CDE) and automating guardrails drastically lower PCI DSS and ISO audit overhead.",
        stat: { value: "60% Reduction", label: "in annual compliance preparation costs" },
      },
    ],
  },

  /* ── 3. HOW WE HELP  ── */
  howWeHelp: {
    label: "Cloud security lifecycle",
    heading: "5-Step Cloud hardening & security methodology",
    sub: "A rigorous, step-by-step security process designed to identify, isolate, and secure cloud infrastructure from development to runtime.",

    steps: [
      {
        num: "01",
        title: "Posture assessment",
        body: "Maps multi-cloud infrastructure assets, scans storage buckets, and inspects IAM permissions across AWS, Azure, and GCP.",
        tags: ["Asset Discovery", "IAM Audit", "CSPM Scanning"],
      },
      {
        num: "02",
        title: "Secure cloud architecture",
        body: "Designs isolated multi-tenant architectures and re-engineers data flows to minimize compliance scope and isolate sensitive data.",
        tags: ["Zero-Trust Segmentation", "CDE Isolation,", "Change Management"],
      },
      {
        num: "03",
        title: "CIS Benchmarks",
        body: "Applies CIS benchmarks to close open management ports and integrates automated guardrails into CI/CD build pipelines.",
        tags: ["Port Hardening", "CIS Benchmarks", "Cloud Security"],
      },
      {
        num: "04",
        title: "Real-Time Threat Detection & Data Loss Prevention",
        body: "Deploys continuous CSPM and cloud DLP solutions to monitor for security drift and prevent sensitive data exfiltration.",
        tags: ["CSPM Alerting", "Security Drift Detection"],
      },
      {
        num: "05",
        title: "Compliance Certification",
        body: "Triggers automated remediation scripts, resolves container runtime vulnerabilities, and prepares audit-ready compliance packages.",
        tags: ["Automated remediation", "Audit Readiness", "Compliance Reporting"],
      },
    ],
  },

  /* ── 4. BUSINESS IMPACT ──── */
  businessImpact: {
    label: "Technical capabilities",
    heading: "Specialized Cloud Hardening & Infrastructure Services",
    sub: "End-to-end security engineering capabilities engineered to secure cloud hosting infrastructure, containers, and pipelines.",

    outcomes: [
      {
        stat: "",
        title: "Cloud Posture Management & Port Defense",
        body: "Hardens public and private cloud hosting infrastructure across AWS, Azure, and GCP to close unhandled server ports and enforce strict IAM boundaries.",
      },
      {
        stat: "K8s RBAC ",
        title: "Auditing & Runtime Container Protection",
        body: "Secures Docker container images, Kubernetes clusters, and service mesh networks by enforcing pod security standards and runtime defenses.",
      },
      {
        stat: "< one min",
        title: "CI/CD Pipeline Scanning",
        body: "SecurWires embeds security checks directly into Git workflows, blocking vulnerability commits before code ever reaches production environments.",
      },
      {
        stat: "24/7",
        title: "Continuous CSPM & Threat Defense",
        body: "Moving beyond point-in-time audits, our continuous CSPM engine maintains persistent visibility to block unauthorized access and compliance drift in real time.",
      },
    ],
  },
    cta: {
    tag:     "Talk to us for a",
    heading: "Secure Tomorrow",
    sub:     "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn:     { label: "Contact Us", href: "/about/contact-us" },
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

/* PAGE COMPONENT*/
export default function Hardening() {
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
