import { useState, useEffect, useRef } from "react";
import "../Compliance.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Privacy Assurance",
    heading: ["Cross-border", "privacy compliance & data governance"],
    sub: "SecurWires delivers complete data privacy transformations, bridging regulatory mandates with technical security controls. We operationalize compliance across EU GDPR, US HIPAA/HITECH, and India's DPDPA 2023 to safeguard sensitive data assets and build consumer trust.",
    bgClass: "hero--solutions",
  },

  /* ── 2. CHALLENGES ──────────────────────────────────────── */
  challenges: {
    label: "Core Frameworks",
    heading: "Multi-jurisdictional privacy coverage",
    sub: "Tailored privacy engineering designed to satisfy cross-border data transfer rules, healthcare safeguards, and data fiduciary obligations.",

    cards: [
      {
        number: "01",
        title: "European data protection",
        body: "Establishes lawful processing bases, designs privacy-by-design architectures, structures ROPA, and automates DSAR workflows for EU data operations.",
        symbol: "⬡",
      },
      {
        number: "02",
        title: "Healthcare data safeguards",
        body: "Audits administrative, physical, and technical controls to secure ePHI, enforce encryption, and manage Business Associate Agreements (BAAs).  ",
        symbol: "◎",
      },
      {
        number: "03",
        title: "Indian data fiduciary governance",
        body: "Operationalizes consent-first architectures, itemized multi-lingual consent management, and Data Principal grievance redressal mechanisms.",
        symbol: "Δ",
      },
      {
        number: "04",
        title: "Unified data mapping",
        body: "Combines multi-framework requirements into a single evidence collection process to avoid redundant privacy audits.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. OUR SOLUTION  ───────────────── */
  solutions: {
    label: "Deep-Dive Execution",
    heading: "Technical safeguards & privacy operationalization",
    sub: "Select a privacy framework or operational layer below to review SecurWires' execution capabilities and audit deliverables.",
    items: [
      {
        id: "01",
        label: "GDPR",
        title: "European general data protection regulation",
        body: "End-to-end data protection frameworks for entities handling data of EU citizens.",
        points: [
          "Formulates comprehensive Records of Processing Activities (ROPA) and data inventory maps.",
          "Executes mandatory Data Protection Impact Assessments (DPIA) for high-risk processing tasks.",
          "Authors compliant Data Processing Agreements (DPAs) and cross-border transfer mechanisms.",
        ],
        symbol: "◉",
      },
      {
        id: "02",
        label: "HIPAA / HITECH",
        title: "Health insurance portability and accountability act",
        body: "Specialized compliance services for Covered Entities and Business Associates handling ePHI.",
        points: [
          "Conducts deep-dive HIPAA Security and Privacy Rule risk analyses.",
          "Verifies end-to-end encryption standards for PHI at rest and in progress.",
          "Reviews and structures legally binding Business Associate Agreements (BAAs).",
          "Delivers workforce privacy awareness training modules and incident response plans.",
          ],
        symbol: "⊕",
      },
      {
        id: "03",
        label: "DPDPA 2023",
        title: "Digital personal data protection act",
        body: "Strategic implementation services for Data Fiduciaries processing personal data within India.",
        points: [
          "Builds consent-first architectures featuring itemized, multi-lingual consent notices.",
          "Deploys automated Data Principal rights workflows for access, correction, and erasure.",
          "Configures localized Data Principal grievance redressal and tracking systems.",
        ],
        symbol: "✦",
      },
      {
        id: "04",
        label: "Technical Safeguards & PETs",
        title: "Privacy-enhancing technologies & engineering",
        body: "Embedding technical privacy controls directly into cloud applications and infrastructure.",
        points: [
          "Deploys automated data discovery tools to identify unmonitored shadow IT and PII stores.",
          "Enforces baseline system hardening using CIS Benchmarks to block unhandled API access.",
          "Centralizes audit evidence collection inside the SecurWires database",
        ],
        symbol: "∿",
      },
    ],
  },

  /* ── 4. PROCESS & METHODOLOGY ───────────────────────────── */
  process: {
    label: "Strategy & Tools",
    heading: "The SecurWires privacy methodology",
    sub: "Toggle through SecurWires' core delivery differentiators to see how we operationalize global privacy compliance.",
    phases: [
      {
        num: "01",
        phase: "Discovery",
        title: "Scope & threat identification",
        body: "Map critical data flows, define compliance boundaries, and perform baseline security assessments to identify operational risks and exposure points.",
        duration: "Step-1",
      },
      {
        num: "02",
        phase: "Optimization",
        title: "Technical system hardening",
        body: "Benchmark existing security controls against regulatory frameworks and apply technical hardening standards to close unhandled system vulnerabilities.",
        duration: "Step-2",
      },
      {
        num: "03",
        phase: "Remediation",
        title: "Control validation & testing",
        body: "Execute developer-level remediation playbooks and re-test technical controls to ensure full resolution of identified gaps.",
        duration: "Step-3",
      },
      {
        num: "04",
        phase: "Certification",
        title: "Attestation & certification",
        body: "Compile audit evidence packages and coordinate with certified partners to issue official reports and compliance attestations.",
        duration: "Step-4",
      },
      {
        num: "05",
        phase: "Validate",
        title: "Continuous compliance support",
        body: "Perform continuous evidence collection, quarterly scans, and policy updates to maintain year-round audit readiness and seamless renewals.",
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
      { threshold: 0.07 },
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

/* PAGE COMPONENT */
export default function Privacy_regulations() {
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

            {/* ⚠️ Exactly 4 cards — 2×2 grid.
                Change to repeat(3, 1fr) if you add a 5th card. */}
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

                  {/* ✨ RIGHT HALF — content */}
                  <div className="so-ch-card__right">
                    <h3 className="so-ch-card__title">{card.title}</h3>
                    <p className="so-ch-card__body">{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. OUR SOLUTION — vertical pill tabs + content */}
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
              {/* ── Pill tab selector (left) ────────────────── */}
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

              {/* ── Content panel (right) ──────────────────── */}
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
