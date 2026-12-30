import { useState, useEffect, useRef } from "react";
import "../Compliance.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "SOC Assurance",
    heading: ["Tailored SOC ", "Reporting and Assurance"],
    sub: "Support customer trust, vendor assurance, and control transparency with reporting aligned to relevant AICPA frameworks.",
    bgClass: "hero--solutions",
  },

  /* ── 2. CHALLENGES ──────────────────────────────────────── */
  challenges: {
    label: "AICPA Frameworks",
    heading: "",
    sub: "Support customer trust, vendor assurance, and control transparency with reporting aligned to relevant AICPA frameworks.",

    cards: [
      {
        number: "01",
        title: "Financial Controls Assessment",
        body: "Evaluate controls relevant to financial reporting through a SOC 1 engagement. Help customers and business partners understand controls that may affect their financial reporting processes.",
        symbol: "⬡",
      },
      {
        number: "02",
        title: "System and Organisation Controls",
        body: "Assess controls relevant to security, availability, processing integrity, confidentiality, and privacy through a SOC 2 engagement, based on the agreed scope.",
        symbol: "◎",
      },
      {
        number: "03",
        title: "Control Design and Operating Effectiveness",
        body: "Evaluate whether controls are suitably designed and, where applicable, operating effectively over the review period. Support the evidence and testing required for the selected SOC engagement.",
        symbol: "Δ",
      },
      {
        number: "04",
        title: "Public Assurance Reporting",
        body: "Communicate a high-level view of system controls through a SOC 3 report, designed for general distribution and stakeholder assurance.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. OUR SOLUTION ───────────────── */
  solutions: {
    label: "Control Deep-Dive",
    heading: "SSAE 18 execution & audit enablement",
    sub: "Choose a SOC reporting option below to review SecurWires' execution capabilities, control mapping, and audit deliverables.",
    items: [
      {
        id: "01",
        label: "Reporting",
        title: "Internal controls over financial reporting",
        body: "Designed for service organizations that directly influence enterprise clients' financial reporting activities.  ",
        points: [
          "Supports both Type 1 and Type 2 audits.",
          "Delivers CPA-signed attestation reports",
          "Satisfies Sarbanes-Oxley (SOX) Section 404 third-party vendor oversight requirements.",
        ],
        symbol: "◉",
      },
      {
        id: "02",
        label: "Trust",
        title: "Trust services criteria technical assurance",
        body: "Evaluates information systems for cloud service providers, SaaS platforms, and technology vendors.",
        points: [
          "Control mapping across security, availability, processing integrity, confidentiality, and privacy",
          "Technical infrastructure hardening utilizing CIS Benchmarks to close open server ports.",
          "Unified control mapping combining SOC 2 with ISO 27001, PCI DSS, GDPR, and DPDPA 2023.  ",
        ],
        symbol: "⊕",
      },
      {
        id: "03",
        label: "Featured",
        title: "Public executive control summaries",
        body: "Derived from SOC 2 Type 2 evaluations to serve as an un-restricted marketing asset.  ",
        points: [
          "Provides high-level control assurance",
          "Designed for public web hosting, RFP submissions, and prospective client distribution.",
        ],
        symbol: "✦",
      },
      {
        id: "04",
        label: "Mapping",
        title: "Single evidence framework mapping",
        body: "Eliminate audit fatigue by mapping SOC controls directly against complementary compliance standards.",
        points: [
          "Maps SSAE 18 Trust Services Criteria directly to ISO/IEC 27001 Annex A controls.",
          "Integrates HIPAA/HITECH administrative and technical safeguards for HealthTech SaaS platforms.",
          "Establishes perpetual audit readiness across regional regulations like DPDPA 2023 and GDPR.",
        ],
        symbol: "∿",
      },
    ],
  },

  /* ── 4. PROCESS & METHODOLOGY ───────────────────────────── */
  process: {
    label: "Strategy & Tools",
    heading: "The SecurWires SOC Advantage",
    sub: "Toggle through SecurWires' core delivery differentiators to see how we streamline SSAE 18 attestation.",
    phases: [
      {
        num: "01",
        phase: "Discovery",
        title: "Scope & threat discovery",
        body: "SecurWires analyzes your infrastructure, maps critical data flows, and defines boundary controls to identify potential compliance gaps early.",
        duration: "Step-1",
      },
      {
        num: "02",
        phase: "Assessment",
        title: "Gap assessment & hardening",
        body: "We evaluate existing security controls against regulatory benchmarks and apply technical system hardening to remediate open vulnerabilities.",
        duration: "Step-2",
      },
      {
        num: "03",
        phase: "Certification",
        title: "Remediation & control validation",
        body: "SecurWires assists engineering teams with hands-on fix implementation and conducts thorough re-testing to verify all controls are operating effectively.",
        duration: "Step-3",
      },
      {
        num: "04",
        phase: "Attestation",
        title: "CPA & QSA certification support",
        body: "We package technical evidence and partner with certified audit entities to issue official reports (ROC, AOC, or SSAE 18 SOC attestations).",
        duration: "Step-4",
      },
      {
        num: "05",
        phase: "Governance",
        title: "Sustained compliance monitoring",
        body: "We provide continuous control tracking, periodic vulnerability scans, and updated policy governance to maintain audit readiness year-round.",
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

/* PAGE COMPONENT */
export default function SOC() {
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

                    <span className="so-sol-tab__idx">0{i + 1}</span>
                    <span className="so-sol-tab__label">{item.label}</span>
                    <span className="so-sol-tab__pip" aria-hidden="true" />
                  </button>
                ))}
              </div>

              {/* ── Content panel──────────────────── */}
              <div
                className="so-sol-panel"
                key={activeTab}
                role="tabpanel"
                aria-label={activeSolution.label}
              >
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

                {/* CTA */}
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
