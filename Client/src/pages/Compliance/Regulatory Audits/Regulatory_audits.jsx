import { useState, useEffect, useRef } from "react";
import "../Compliance.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Sector Assurance",
    heading: ["Financial regulatory ", "security & compliance"],
    sub: "SecurWires delivers specialized regulatory assurance aligned with central bank, insurance, and securities mandates to safeguard critical financial infrastructure. We evaluate core platforms, enforce zero-trust perimeter controls, and prepare board-ready filings to ensure total compliance across RBI, IRDAI, and SEBI regulatory jurisdictions.",
    bgClass: "hero--solutions",
  },

  /* ── 2. CHALLENGES ──────────────────────────────────────── */
  challenges: {
    label: "Sector Mandates",
    heading: "Financial & capital market regulatory oversight",
    sub: "Rigorous regulatory auditing tailored to satisfy strict central bank mandates, insurance guidelines, and market infrastructure resilience standards.",

    cards: [
      {
        number: "01",
        title: "Central bank system audits",
        body: "Audits core banking platforms, payment gateways, and vendor interfaces to deliver official RBI IT/IS System Audit Reports (SAR).",
        symbol: "⬡",
      },
      {
        number: "02",
        title: "Digital insurance portal security",
        body: "Validates Insurance Self Network Platforms (ISNP), policy distribution workflows, and policyholder PII encryption to issue IRDAI audit certificates.",
        symbol: "◎",
      },
      {
        number: "03",
        title: "Market infrastructure cyber resilience",
        body: "Conducts biannual audits, perimeter segregation, and crisis drills for stock brokers, depositories, and market infrastructure institutions (MIIs).",
        symbol: "Δ",
      },
      {
        number: "04",
        title: "Cross-mandate evidence mapping",
        body: "Consolidates overlapping RBI, IRDAI, and SEBI technical controls into a single continuous evidence-gathering framework.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. OUR SOLUTION — ta ───────────────── */
  solutions: {
    label: "Deep-Dive Execution",
    heading: "Technical execution & regulatory attestation",
    sub: "Select a sector framework below to review SecurWires' execution capabilities, control mapping, and regulatory deliverables.",
    items: [
      {
        id: "01",
        label: "RBI SAR",
        title: "Reserve bank IT/IS system audit reports",
        body: "Technical evaluation for commercial banks, NBFCs, payment aggregators, and prepaid payment instrument (PPI) issuers.",
        points: [
          "Audits core banking infrastructure, interbank clearing platforms, and database isolation.",
          "Conducts mandatory third-party vendor risk assessments and API dependency reviews.",
          "Remediates configuration flaws and unhandled server ports using CIS SecureSuite Benchmarks.",
          "Delivers official board-approved System Audit Reports (SAR) for central bank filings.",
        ],
        symbol: "◉",
      },
      {
        id: "02",
        label: "IRDAI ISNP",
        title: "Insurance self network platform compliance",
        body: "Mandatory security evaluation for insurers and intermediaries conducting insurance e-commerce.",
        points: [
          "Validates digital policy issuance engines, app platforms, and web interface security.",
          "Verifies end-to-end encryption for policyholder PII and online payment gateway integrations.",
          "Inspects non-repudiation audit logging, telemetry integrity, and access controls.",
        ],
        symbol: "⊕",
      },
      {
        id: "03",
        label: "SEBI CSCRF",
        title: "Cyber security & cyber resilience framework",
        body: "Comprehensive cyber resilience audits for MIIs, stock brokers, mutual funds, and depository participants.",
        points: [
          "Executes mandatory cyber audits and vulnerability scans.",
          "Verifies zero-trust access controls, network perimeter segregation, and SOC log correlation.",
          "Compiles SEBI CSCRF audit compliance filings and CISO risk reporting packages.",
        ],
        symbol: "✦",
      },
      {
        id: "04",
        label: "BFSI Control",
        title: "Multi-mandate integration & scoping",
        body: "Harmonizing financial regulatory mandates with global security standards to optimize audit costs.",
        points: [
          "Maps sector mandates directly to ISO/IEC 27001 ISMS and SOC 2 Trust Principles.",
          "Integrates PCI DSS cardholder payment security across banking and e-commerce portals.",
          "Aligns data privacy workflows with DPDPA 2023 data fiduciary requirements.",
          "Centralizes all regulatory evidence tracking inside the SecurWires Customer Portal.",
        ],
        symbol: "∿",
      },
    ],
  },

  /* ── 4. PROCESS & METHODOLOGY ───────────────────────────── */
  process: {
    label: "Strategy & Tools",
    heading: "The SecurWires regulatory methodology",
    sub: "Toggle through SecurWires' core delivery differentiators to see how we streamline sector-specific regulatory audits.",
    phases: [
      {
        num: "01",
        phase: "Discovery",
        title: "Discovery & Threat Mapping",
        body: "Map critical data flows, define compliance boundaries, and conduct baseline vulnerability assessments to expose early security risks.",
        duration: "Step-1",
      },
      {
        num: "02",
        phase: "Optimization",
        title: "Gap analysis & system hardening",
        body: "Evaluate existing controls against regulatory benchmarks and apply technical system hardening using CIS standards to close exposure points.",
        duration: "Step-2",
      },
      {
        num: "03",
        phase: "Certification",
        title: "Remediation & control testing",
        body: "Work directly with engineering teams to implement developer-level fixes and perform re-testing to ensure technical controls operate effectively.",
        duration: "Step-3",
      },
      {
        num: "04",
        phase: "Attestation",
        title: "Compliance audit & attestation",
        body: "Package complete audit evidence and coordinate with certified partners to issue official reports including AOC, ROC, and SSAE 18 SOC attestations.",
        duration: "Step-4",
      },
      {
        num: "05",
        phase: "Governance",
        title: "Sustained Compliance Monitoring",
        body: "Deliver ongoing evidence collection, quarterly vulnerability scans, and policy updates to ensure continuous audit readiness and seamless renewals.",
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
export default function Regulatory_audits() {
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
