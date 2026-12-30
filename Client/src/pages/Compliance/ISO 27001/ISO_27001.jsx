import { useState, useEffect, useRef } from "react";
import "../Compliance.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "ISO 27001 Assurance",
    heading: ["Universal Governance.", "Seamless Execution."],
    sub: " SecurWires delivers end-to-end ISO/IEC 27001 Information Security Management System (ISMS) implementation, transforming compliance into an operational security framework. We establish auditable control environments, align risk treatment strategies, and guide organizations through Stage 1 and Stage 2 certification readiness.  ",
    bgClass: "hero--solutions",
  },

  /* ── 2. CHALLENGES ──────────────────────────────────────── */
  challenges: {
    label: "Implementation Pillars",
    heading: "Auditable ISMS Execution",
    sub: "Engineered to manage information risks, secure sensitive data assets, and establish institutional buyer trust.",

    cards: [
      {
        number: "01",
        title: "Business-aligned risk modeling",
        body: "Conducts asset discovery, identifies threat vectors, and formulates targeted Risk Treatment Plans (RTP) alongside Annex A control selections.",
        symbol: "⬡",
      },
      {
        number: "02",
        title: "Technical & operational controls",
        body: "Implements mandatory security controls across access, cryptography, cloud security, and system hardening using CIS Benchmarks.",
        symbol: "◎",
      },
      {
        number: "03",
        title: "Independent internal audits",
        body: "Executes internal pre-audits, reviews control efficiency, and compiles evidence packages to ensure 100% audit readiness.",
        symbol: "Δ",
      },
      {
        number: "04",
        title: "Governance optimization",
        body: "Drives corrective action workflows, updates control frameworks against emerging threats, and optimizes ISMS performance prior to certification.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. OUR SOLUTION  ───────────────── */
  solutions: {
    label: "Framework Deep-Dive",
    heading: "ISO 27001 Execution & Certification Lifecycle",
    sub: "Select an ISMS phase below to review SecurWires' execution capabilities, control mapping, and certification deliverables.",
    items: [
      {
        id: "",
        label: "Exposure ",
        title: "Asset boundary & threat identification",
        body: "Defines ISMS boundaries and conducts comprehensive threat assessments across infrastructure and operational data flows.  ",
        points: [
          "Maps databases, source code, cloud interfaces, and unmonitored shadow IT.",
          "Formulates detailed Risk Assessment Reports and Statement of Applicability (SoA).",
        ],
        symbol: "◉",
      },
      {
        id: "02",
        label: "Hardening",
        title: "Safeguard & technical hardening",
        body: "Enforces technical and administrative controls to close security gaps across modern IT operational environments.",
        points: [
          "Implements controls across Access Control, Cryptography, Physical Security.",
          "Closes open server ports and disables legacy protocols using CIS SecureSuite Benchmarks.",
          "Authors audit-ready ISMS policy sets, Standard Operating Procedures (SOPs)",
        ],
        symbol: "⊕",
      },
      {
        id: "03",
        label: "Audit & review",
        title: "Internal audit & evidence verification",
        body: "Validates operational effectiveness of controls before engaging external accredited auditors.",
        points: [
          "Conducts full-scope internal pre-audits across all operational business units.",
          "Delivers Gap Remediation Verification Reports to eliminate Stage 1/Stage 2 audit findings.",
        ],
        symbol: "✦",
      },
      {
        id: "04",
        label: "Policies",
        title: "Single evidence framework integration",
        body: "Cross-maps ISO/IEC 27001 controls with international standards to eliminate redundant compliance overhead.",
        points: [
          "Maps ISO 27001 Annex A controls directly to AICPA Trust Services Criteria (SOC 2).",
          "Integrates PCI DSS v4.0 cardholder data environment safeguards into central ISMS policies.",
          "Aligns privacy controls with GDPR, HIPAA, and DPDPA 2023 data obligations.",
        ],
        symbol: "∿",
      },
    ],
  },

  /* ── 4. PROCESS & METHODOLOGY ───────────────────────────── */
  process: {
    label: "Delivery Lifecycle",
    heading: "Proven 4-Step Implementation Process",
    sub: "",
    phases: [
      {
        num: "01",
        phase: "Discovery",
        title: "Scope & threat discovery",
        body: "SecurWires analyzes your infrastructure, maps critical data flows, and defines CDE and compliance boundaries to uncover hidden vulnerabilities early.",
        duration: "Step-1",
      },
      {
        num: "02",
        phase: "Optimization",
        title: "Gap assessment & hardening",
        body: "We evaluate security controls against regulatory benchmarks and apply technical system hardening using CIS standards to close unhandled exposure points.",
        duration: "Step-2",
      },
      {
        num: "03",
        phase: "Remediation",
        title: "Remediation & Control Validation",
        body: "SecurWires works alongside engineering teams to implement fixes and performs thorough re-testing to verify all technical controls operate effectively.",
        duration: "Step-3",
      },
      {
        num: "04",
        phase: "Certification",
        title: "Audit attestation & certification",
        body: "We package audit evidence and coordinate with certified bodies to issue official reports including AOC, ROC, and SSAE 18 SOC attestations.",
        duration: "Step-4",
      },
      {
        num: "05",
        phase: "Governance",
        title: "Sustained compliance support",
        body: "We deliver continuous monitoring, quarterly vulnerability scans, and policy updates to maintain year-round audit readiness and seamless renewals.",
        duration: "Step-5",
      },
    ],
  },
  cta: {
    tag: "Talk to us for a",
    heading: "Secure Tomorrow",
    sub: "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn: { label: "Contact Us", href: "/aboutUs/contactUs" },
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
      { threshold: 0.07 },
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

export default function GIS_standards() {
  const pageRef = useRef(null);
  const trackRef = useRef(null);
  const [activeTab, setActiveTab] = useState(CONFIG.solutions.items[0].id);
  const [activePhase, setActivePhase] = useState(0);
  useReveal(pageRef);

  const activeSolution = CONFIG.solutions.items.find((s) => s.id === activeTab);

  return (
    <>
      <main className="so-page" ref={pageRef}>
        {/* 1. HERO */}
        <section className={`so-hero ${CONFIG.hero.bgClass}`}>
          <div className="so-hero__glow" aria-hidden="true" />
          <div className="container so-hero__inner">
            <span className="so-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="so-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}
              <br />
              <em className="so-hero__heading--accent">
                {CONFIG.hero.heading[1]}
              </em>
            </h1>
            <p className="so-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
            <div className="so-hero__rule reveal delay-3" aria-hidden="true">
              <span className="so-hero__rule-dot" />
              <span className="so-hero__rule-line" />
              <span className="so-hero__rule-dot" />
            </div>
          </div>
          <div className="so-hero__scrim" aria-hidden="true" />
        </section>

        {/* 2. CHALLENGES — */}
        <section className="so-challenges">
          <div className="container">
            <div className="so-sec-header reveal">
              <div>
                <span className="section-label">{CONFIG.challenges.label}</span>
                <h2 className="so-sec-heading">{CONFIG.challenges.heading}</h2>
              </div>
              <p className="so-sec-sub">{CONFIG.challenges.sub}</p>
            </div>

            <div className="so-ch-grid">
              {CONFIG.challenges.cards.map((card, i) => (
                <article
                  key={i}
                  className="so-ch-card reveal"
                  style={{ "--delay": `${0.06 + i * 0.08}s` }}
                >
                  {/* ✨ LEFT HALF — dark panel with big number */}
                  <div className="so-ch-card__left" aria-hidden="true">
                    <span className="so-ch-card__big-num">{card.number}</span>
                    <span className="so-ch-card__sym">{card.symbol}</span>
                  </div>

                  <div className="so-ch-card__right">
                    <h3 className="so-ch-card__title">{card.title}</h3>
                    <p className="so-ch-card__body">{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. OUR SOLUTION  */}
        <section className="so-solutions">
          <div className="so-solutions__glow" aria-hidden="true" />
          <div className="container">
            <div className="so-sec-header reveal">
              <div>
                <span className="section-label">{CONFIG.solutions.label}</span>
                <h2 className="so-sec-heading">{CONFIG.solutions.heading}</h2>
              </div>
              <p className="so-sec-sub">{CONFIG.solutions.sub}</p>
            </div>

            <div className="so-sol-layout reveal delay-2">

              <div
                className="so-sol-tabs"
                role="tablist"
                aria-label="Solution areas"
              >
                {CONFIG.solutions.items.map((item, i) => (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={item.id === activeTab}
                    className={`so-sol-tab${item.id === activeTab ? " so-sol-tab--active" : ""}`}
                    onClick={() => setActiveTab(item.id)}
                    tabIndex={item.id === activeTab ? 0 : -1}
                  >
                    {/* ✨ Index number */}
                    <span className="so-sol-tab__idx">0{i + 1}</span>
                    <span className="so-sol-tab__label">{item.label}</span>
                    {/* ✨ Active indicator — morphs to a full-height gold strip */}
                    <span className="so-sol-tab__pip" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div
                className="so-sol-panel"
                key={activeTab}
                role="tabpanel"
                aria-label={activeSolution.label}
              >
                {/* ✨ Giant symbol watermark behind content, changes per tab */}
                <span className="so-sol-panel__wm" aria-hidden="true">
                  {activeSolution.symbol}
                </span>

                <div className="so-sol-panel__inner">
                  {/* Left: title + body */}
                  <div className="so-sol-panel__main">
                    <span className="so-sol-panel__tag">
                      {activeSolution.label}
                    </span>
                    <h3 className="so-sol-panel__title">
                      {activeSolution.title}
                    </h3>
                    <p className="so-sol-panel__body">{activeSolution.body}</p>
                  </div>

                  {/* Right: bullet points */}
                  <ul className="so-sol-panel__points" aria-label="Key points">
                    {activeSolution.points.map((pt, i) => (
                      <li key={i} className="so-sol-point">
                        {/* ✨ Gold check icon */}
                        <span className="so-sol-point__icon" aria-hidden="true">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ✨ CTA */}
                <a href="/contact" className="so-sol-panel__cta">
                  Learn more about this solution
                  <svg
                    width="14"
                    height="14"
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
            </div>
          </div>
        </section>

        {/* 4. PROCESS & METHODOLOGY */}
        <section className="so-process">
          <div className="container">
            <div className="so-sec-header reveal">
              <div>
                <span className="section-label">{CONFIG.process.label}</span>
                <h2 className="so-sec-heading">{CONFIG.process.heading}</h2>
              </div>
              <p className="so-sec-sub">{CONFIG.process.sub}</p>
            </div>

            {/* ── Active phase detail panel ────────────────── */}
            <div
              className="so-phase-detail reveal delay-1"
              key={activePhase}
              aria-live="polite"
            >
              <div className="so-phase-detail__header">
                <span className="so-phase-detail__num">
                  {CONFIG.process.phases[activePhase].num}
                </span>
                <div>
                  <span className="so-phase-detail__phase">
                    {CONFIG.process.phases[activePhase].phase}
                  </span>
                  <h3 className="so-phase-detail__title">
                    {CONFIG.process.phases[activePhase].title}
                  </h3>
                </div>
                <span className="so-phase-detail__duration">
                  {CONFIG.process.phases[activePhase].duration}
                </span>
              </div>
              <p className="so-phase-detail__body">
                {CONFIG.process.phases[activePhase].body}
              </p>
            </div>

            {/* ── Horizontal phase track ───────────────────── */}
            <div className="so-track-wrap reveal delay-2">
              {/* Progress rail */}
              <div className="so-track__rail" aria-hidden="true">
                <div
                  className="so-track__fill"
                  style={{
                    width: `${((activePhase + 1) / CONFIG.process.phases.length) * 100}%`,
                  }}
                />
              </div>

              {/* Phase cards — horizontally scrollable */}
              <div
                className="so-track"
                ref={trackRef}
                role="group"
                aria-label="Process phases"
              >
                {CONFIG.process.phases.map((phase, i) => (
                  <button
                    key={i}
                    className={`so-track-card${i === activePhase ? " so-track-card--active" : ""}${i < activePhase ? " so-track-card--done" : ""}`}
                    onClick={() => setActivePhase(i)}
                    aria-label={`Phase ${phase.num}: ${phase.phase}`}
                    aria-pressed={i === activePhase}
                  >
                    {/* Node on rail */}
                    <span className="so-track-card__node" aria-hidden="true">
                      {i < activePhase ? (
                        /* Done: checkmark */
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        phase.num
                      )}
                    </span>
                    <span className="so-track-card__phase">{phase.phase}</span>
                    <span className="so-track-card__dur">{phase.duration}</span>
                  </button>
                ))}
              </div>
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
