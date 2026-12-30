import { useState, useEffect, useRef } from "react";
import "../Compliance.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: " PCI DSS SERVICES",
    heading: ["Secure Every", "Transaction"],
    sub: "As a PCI SSC Qualified Security Assessor (QSA) company, SecurWires helps organisations assess, strengthen and maintain PCI DSS compliance across their payment environment. From scope definition and gap assessment to security controls, remediation and attestation support, we turn compliance requirements into measurable security practices.",
    bgClass: "hero--solutions",
  },

  /* ── 2. OFFERINGS ──────────────────────────────────────── */
  offerings: {
    label: "Standard Overview",
    heading: " End-to-end PCI compliance, built around your environment",
    sub: "From defining your cardholder data environment to validating controls and preparing compliance evidence, our PCI services address the requirements that matter to your payment ecosystem.",

    cards: [
      {
        number: "01",
        title: "PCI DSS Assessment",
        body: "Comprehensive QSA-led assessment of applicable PCI DSS requirements, including CDE scoping, control validation, evidence review and remediation guidance.",
        symbol: "⬡",
      },
      {
        number: "02",
        title: "PCI DSS SAQ Compliance",
        body: "Guidance for eligible organisations completing the appropriate Self-Assessment Questionnaire, with evidence review, control validation and support through the compliance documentation process.",
        symbol: "◎",
      },
      {
        number: "03",
        title: "PCI Secure Software Compliance",
        body: "Security assessment and advisory support for payment software, covering secure development practices, vulnerability management, software security controls and remediation.",
        symbol: "Δ",
      },
      {
        number: "04",
        title: "IATA PCI DSS Compliance",
        body: "PCI DSS compliance support for IATA-accredited travel agencies handling card payments through the BSP ecosystem, including assessment, evidence preparation and compliance documentation.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. OUR SOLUTION  ───────────────── */
  solutions: {
    label: "Deep Dive",
    heading: "Operational Excellence & Audit Readiness",
    sub: "Explore how SecurWires approaches each PCI security framework, from assessment and evidence validation to remediation and ongoing compliance readiness.",
    items: [
      {
        id: "pci-dss",
        label: "PCI DSS",
        title: "PCI DSS compliance program",
        body: "Build a PCI DSS program around your actual payment environment, with defined scope, validated controls, evidence and remediation pathways. SecurWires helps organisations address PCI DSS v4.0.1 requirements through structured assessment, technical validation and compliance readiness.",
        points: [
          "CDE scope and architecture assessment",
          "PCI DSS control and evidence validation",
          "Technical security testing and remediation guidance",
          "QSA-led assessment and compliance documentation, where applicable",
        ],
        symbol: "◉",
      },
      {
        id: "guidance",
        label: "SAQ guidance",
        title: "PCI DSS SAQ guidance",
        body: "Determine the appropriate Self-Assessment Questionnaire based on your payment environment and eligibility, then build the evidence and control validation needed to complete it accurately.",
        points: [
          "SAQ eligibility and scope review",
          "Requirement-by-requirement guidance",
          "Evidence and control validation",
          "SAQ and Attestation of Compliance support",
        ],
        symbol: "⊕",
      },
      {
        id: "iata",
        label: "IATA-PCI",
        title: "IATA PCI DSS compliance",
        body: "Address PCI DSS requirements within the travel payment environment with a compliance approach aligned to the operational realities of IATA-accredited travel businesses and their payment ecosystem.",
        points: [
          "Payment environment and scope assessment",
          "PCI DSS control-gap identification",
          "Evidence and documentation support",
          "Remediation and validation guidance",
        ],
        symbol: "✦",
      },
      {
        id: "ds",
        label: "PCI Security",
        title: "PCI Secure Software",
        body: "Assess and strengthen payment software security across its development and operational lifecycle, with controls designed to protect payment transactions and payment account data.",
        points: [
          "Secure payment software assessment",
          "Secure development lifecycle review",
          "Software vulnerability and control assessment",
          "Remediation and validation guidance",
        ],
        symbol: "∿",
      },
    ],
  },

  /* ── 4. PROCESS & METHODOLOGY ───────────────────────────── */
  process: {
    label: "Execution Strategy",
    heading: "The SecurWires advantage",
    sub: "Switch through our core capabilities below to see how SecurWires accelerates audit readiness and reduces operational friction.",
    phases: [
      {
        num: "01",
        phase: "Discovery",
        title: "Scope & gap analysis",
        body: "SecurWires maps network boundaries and identifies vulnerabilities to define your Cardholder Data Environment (CDE) and reduce audit complexity.",
        duration: "Step-1",
      },
      {
        num: "02",
        phase: "Optimization",
        title: "Security architecture & remediation",
        body: "We implement tokenization, network segmentation, and system hardening recommendations to address compliance gaps and secure payment flows.",
        duration: "Step-2",
      },
      {
        num: "03",
        phase: "Validation",
        title: "Formal QSA assessment",
        body: "Our Qualified Security Assessors conduct comprehensive testing, ASV scans, and evidence validation against required PCI standards.",
        duration: "Step-3",
      },
      {
        num: "04",
        phase: "Attestation",
        title: "Attestation of compliance",
        body: "SecurWires issues official QSA-signed Attestations of Compliance (AOC) and Reports on Compliance (ROC) for payment gateways and acquiring banks.",
        duration: "Step-4",
      },
      {
        num: "05",
        phase: "Governance",
        title: "Sustained audit readiness",
        body: "We provide year-round security monitoring, quarterly scanning, and guidance to ensure continuous compliance ahead of annual renewals.",
        duration: "Step-5",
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

export default function PCI_Standards() {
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

        {/* 2. OFFERINGS — */}
        <section className="so-challenges">
          <div className="container">
            <div className="so-sec-header reveal">
              <div>
                <span className="section-label">{CONFIG.offerings.label}</span>
                <h2 className="so-sec-heading">{CONFIG.offerings.heading}</h2>
              </div>
              <p className="so-sec-sub">{CONFIG.offerings.sub}</p>
            </div>

            <div className="so-ch-grid">
              {CONFIG.offerings.cards.map((card, i) => (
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

              {/* ── Content panel ──────────────────── */}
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
