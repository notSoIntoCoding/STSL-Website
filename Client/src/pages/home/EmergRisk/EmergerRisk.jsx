import { useEffect, useRef } from "react";
import "./EmergerRisk.css";

const SECTION = {
  label:   "Emerging Cybersecurity Risks & Regulatory requirements",

  heading: "Preparing for Emerging Cybersecurity threats & regulations",

  subtext: "As digital technologies evolve, new cyber threats and regulatory requirements emerge across AI, quantum computing, IoT/OT, blockchain, and software supply chains. SecurWires helps organizations assess and manage these emerging security risks:",
//   cta: { label: "Speak to an expert", href: "#contact" },
};

const CARDS = [
  {
    number: "01",
    title:  "AI Security & Governance",
    desc:   "Protect proprietary AI platforms against prompt injection attacks, training data poisoning, shadow AI usage, and non-transparent decision loops.",
    tags:   ["Model Risk", "AI Regulation", "LLM Security"],
    symbol: "Ψ",
  },
  {
    number: "02",
    title:  "Quantum & Cryptographic Transition",
    desc:   "Defend sensitive data against 'harvest now, decrypt later' threats by establishing cryptographic agility and migrating to NIST-standardized quantum-resistant algorithms.",
    tags:   ["PQC Migration", "Crypto-Agility", "NIST PQC"],
    symbol: "∿",
  },
  {
    number: "03",
    title:  "IoT & OT Risk",
    desc:   "Gain 100% visibility over unpatched legacy hardware and connected devices to protect converged IT/OT environments in manufacturing, energy, and healthcare.",
    tags:   ["OT Security", "ICS/SCADA", "Device Identity"],
    symbol: "◎",
    
  },
  {
    number: "04",
    title:  "Blockchain Governance",
    desc:   "Smart contract vulnerabilities, DeFi exploits, and regulatory ambiguity around tokenised assets demand a governance-first approach to blockchain adoption inside enterprises.",
    tags:   ["Smart Contracts", "DeFi Risk", "Token Governance"],
    symbol: "⬡",
  },
  {
    number: "05",
    title:  "Cyber Supply Chain & SBOM Risk",
    desc:   "Mitigate third-party dependency vulnerabilities through automated Software Bill of Materials (SBOM) tracking, open-source risk scoring, and vendor assessments.",
    tags:   ["SBOM", "Third-Party Risk", "Software Provenance"],
    symbol: "⊕",
  },
  {
    number: "06",
    title:  "ESG & Climate-Related Risk Reporting",
    desc:   "Satisfy board-level ESG climate disclosure mandates (CSRD, TCFD, SEC) by creating verifiable, tamper-proof data pipelines for regulatory compliance reporting.",
    tags:   ["CSRD", "TCFD", "SEC Climate Rules"],
    symbol: "∞",
    // span: "wide",
  },
];

/* ── Card component ──────────────────────────────────────── */
function RiskCard({ card, index }) {
  return (
    <article
      className={`er-card${card.span === "wide" ? " er-card--wide" : ""} reveal`}
      style={{ "--delay": `${0.06 + index * 0.07}s` }}
      aria-label={card.title}
    >
      {/* Top accent bar — grows from left on hover
          This is the primary hover affordance replacing image zoom */}
      <div className="er-card__accent-bar" aria-hidden="true" />

      {/*  Watermark symbol large, very faint, bottom-right  */}
      <span className="er-card__watermark" aria-hidden="true">
        {card.symbol}
      </span>

      {/* Corner index number — top-right, small */}
      <span className="er-card__num" aria-hidden="true">{card.number}</span>

      {/* ── Card content ──────────────────────────────────── */}
      <div className="er-card__body">

        <div className="er-card__icon-strip" aria-hidden="true">
          <span className="er-card__icon-char">{card.symbol}</span>
          <span className="er-card__icon-rule" />
        </div>

        <h3 className="er-card__title">{card.title}</h3>
        <p  className="er-card__desc">{card.desc}</p>

        {/* Tags */}
        <div className="er-card__tags" aria-label="Related topics">
          {card.tags.map(t => (
            <span key={t} className="er-card__tag">{t}</span>
          ))}
        </div>

        {/* Bottom "l|earn more"*/}
        <div className="er-card__footer">
          <a href="/aboutUs/contactUs" className="er-card__link" tabIndex={0}>
            Discuss this risk
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export default function EmergeRisk() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="er-section custom_padding__sections " ref={sectionRef} id="emerging-risk">
      <div className="container">

        {/* ── Header ──────────────────────────────────────────  */}
        <div className="er-header reveal">

          <div className="er-header__left">
            <span className="section-label">{SECTION.label}</span>
            <h2 className="er-heading">
              {SECTION.heading.split("\n").map((line, i) => (
                <span key={i} className={i === 1 ? "er-heading--accent" : ""}>
                  {line}{i === 0 && <br />}
                </span>
              ))}
            </h2>
          </div>

          <div className="er-header__right">
            <p className="er-subtext">{SECTION.subtext}</p>
            {SECTION.cta && (
              <a href={SECTION.cta.href} className="er-cta">
                {SECTION.cta.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* ── Cards grid ──────────────────────────────────────
            ⚠️ Grid uses auto-placement with er-card--wide
               spanning 2 columns. See CSS for the rules.          */}
        <div className="er-grid">
          {CARDS.map((card, i) => (
            <RiskCard key={card.number} card={card} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}