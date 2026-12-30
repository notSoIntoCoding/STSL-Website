import { useEffect, useRef } from "react";
import "../Industries.css";

const CONFIG = {

  hero: {
    tag:     "BFSI",
    heading: ["Simple Security For ", "Financial Services"],
    sub:     "Protect your banking platforms, payment gateways, and fintech apps. We deliver complete regulatory compliance, advanced VAPT, and real-time threat defence built for the modern BFSI sector.",
    bgClass: "hero--banking",
  },

  /* ── 2. OVERVIEW ──────────────────────────────────────────w  */
  overview: {
    label:   "Information Security for Banking Sectors",
    heading: "Protecting Modern Financial Institutions From Complex Digital Cyber Threats",
    body: [
      "Financial systems face constant attacks, strict regulations, and growing fraud risks across all digital channels every day.",
      "We protect your financial ecosystem. By detecting vulnerabilities on time, we keep your customers’ funds safe and let you deliver innovation and audit security with confidence.",
    ],
    stats: [
      { value: "100% ", label: "Audit success"         },
      { value: "PCI DSS", label: "Certified authority" },
      { value: "9+",  label: "Years in BFSI"         },
      { value: "0", label: "Data breaches"           },
    ],
  },

  challenges: {
    label:   "Industry Coverage",
    heading: "Tailored Financial Cyber Defense",
    subhead: "Built For Modern Banking",
    cards: [
      {
        title:  "Traditional & Digital Banking",
        body:   "Protect core banking systems, retail accounts, and fast-growing neo-banking platforms against unauthorized access, high-frequency cyber attacks, and data leaks.",
        symbol: "🏦",
      },
      {
        title:  "Payments & Aggregators",
        body:   "Secure digital payment gateways and transaction pipelines with continuous API security checks and strict data encryption to stop fraud.",
        symbol: "💳",
      },
      {
        title:  "NBFCs & Lending Platforms",
        body:   "Safeguard non-banking financial companies from lending fraud, cloud vulnerabilities, and vendor supply chain risks with automated compliance testing.",
        symbol: "🛡️",
      },
      {
        title:  "FinTech Innovations & Platforms",
        body:   "Secure fast-moving software releases with complete vulnerability assessment and penetration testing across web platforms, mobile apps, and APIs.",
        symbol: "💻",
      },
      {
        title:  "InsureTech & Insurance",
        body:   "Safeguard confidential policyholder data, digital claims processing, and underlying insurance platforms with robust privacy frameworks and access controls.",
        symbol: "📑",
      },
      {
        title:  "RegTech & Compliance Systems",
        body:   "Help regulatory technology tools maintain continuous compliance benchmarks, secure data transfer protocols, and prepare effortlessly for mandatory audits.",
        symbol: "🗂️",
      },
    ],
  },

  services: {
    label:   "Where We Help",
    heading: "Key Threats & Operational Focus Areas",
    items: [
      {
        id:    "consulting",
        title: "Security Consulting",
        description: "Strategic advisory services helping banks navigate complex regulatory landscapes, architect secure systems, and build long-term security roadmaps aligned with business objectives.",
        tags:  ["CISO Advisory", "Architecture Review", "Regulatory Advisory"],
      },
      {
        id:    "security",
        title: "Payment & API Security",
        description: "Find and fix critical code flaws in payment processing gateways, financial integrations, and mobile banking APIs before attackers exploit them.",
        tags:  ["API Safety", "Gateway Defence", "VAPT",],
      },
      {
        id:    "testing",
        title: "Security Testing",
        description: "Comprehensive VAPT, red team exercises, application security testing, and ATM/banking-specific penetration testing to identify vulnerabilities before attackers do.",
        tags:  ["VAPT", "Red Team", "App Security", "ATM Security"],
      },
      {
        id:    "Fraud",
        title: "AI Fraud Defense",
        description: "Block AI-driven financial crime, advanced fraud tactics, and malicious automated attacks before they cause financial loss or compromise sensitive user accounts.",
        tags:  ["AI Security ", "Fraud Prevention ", "Threat Intelligence", "Crime Handling"],
      },
      {
        id:    "chain",
        title: "Supply Chain Risks",
        description: "Evaluate third-party vendor access points and secure your cyber supply chain from hidden entry vulnerabilities across connected partner networks.",
        tags:  ["Vendor Risk ", "Supply Chain ", "Access Control"],
      },
      {
        id:    "products",
        title: "Security Products",
        description: "Proprietary tools including card data scanners, SAQ managers, and compliance dashboards purpose-built for the payment card and banking ecosystem.",
        tags:  ["Card Data Scanner", "SAQ Manager", "Compliance Dashboard"],
      },
    ],
  },

  /* ── 5. CAPABILITIES ────────*/
  capabilities: {
    label:   "Regulatory Standards",
    heading: "Complete Regulatory Compliance Made Easy",
    sub:     "Meet all mandatory security standards easily with our automated testing and guided audit readiness frameworks.",
    items: [
      { title: "PCI-DSS Compliance & Maintenance",    symbol: "💳" },
      { title: "BIS Cyber Resilience Framework",      symbol: "🏢" },
      { title: "SOC 2 & ISO 27001 Audit Readiness",   symbol: "🏅" },
      { title: "DPDPA 2023 & GDPR Data Privacy",      symbol: "🔐" },
      { title: "Real-Time Threat & Forensic Testing", symbol: "📡" },
      { title: "Mandatory Minimum Security Baselines",symbol: "📋" },
    ],
  },

  /* ── 6. CTA STRIP */
  cta: {
    tag:     "Talk to us for a",
    heading: "Secure Tomorrow",
    sub:     "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn:     { label: "Contact Us", href: "/aboutUs/contactUs" },
  },
};

/* ------- HOOKS --------------------*/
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

/* ------ SERVICES TAB STATE -------------- */
import { useState } from "react";

/* PAGE COMPONENT */
export default function BFSI() {
  const pageRef    = useRef(null);
  const [activeTab, setActiveTab] = useState(CONFIG.services.items[0].id);
  useReveal(pageRef);

  const activeService = CONFIG.services.items.find(s => s.id === activeTab);

  return (
    <>
      <main className="ip-page" ref={pageRef}>

        {/* Hero */}
        <section className={`ip-hero ${CONFIG.hero.bgClass}`}>
          <div className="ip-hero__glow" aria-hidden="true" />
          <div className="container ip-hero__inner">
            <span className="ip-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="ip-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}
              <br />
              <em className="ip-hero__heading--accent">{CONFIG.hero.heading[1]}</em>
            </h1>
            <p className="ip-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>

            {/* ✨ Decorative rule — consistent with secondary pages */}
            <div className="ip-hero__rule reveal delay-3" aria-hidden="true">
              <span className="ip-hero__rule-dot" />
              <span className="ip-hero__rule-line" />
              <span className="ip-hero__rule-dot" />
            </div>
          </div>

          <div className="ip-hero__scrim" aria-hidden="true" />
        </section>

        {/* 2. OVERVIEW — 2-col split */}
        <section className="ip-overview">
          <div className="container ip-overview__inner">

            {/* Left */}
            <div className="ip-overview__left reveal">
              <span className="section-label">{CONFIG.overview.label}</span>
              <h2 className="ip-overview__heading">
                {CONFIG.overview.heading}
              </h2>
            </div>

            {/* Right */}
            <div className="ip-overview__right reveal delay-2">
              {CONFIG.overview.body.map((para, i) => (
                <p key={i} className="ip-overview__body">{para}</p>
              ))}

              {/* ✨ Stats row */}
              <div className="ip-overview__stats">
                {CONFIG.overview.stats.map((s, i) => (
                  <div key={i} className="ip-stat">
                    <span className="ip-stat__value">{s.value}</span>
                    <span className="ip-stat__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 3. CHALLENGES — card grid */}
        <section className="ip-challenges">
          <div className="container">

            <div className="ip-challenges__header reveal">
              <div className="ip-challenges__header-left">
                <span className="section-label">{CONFIG.challenges.label}</span>
                <h2 className="ip-challenges__heading">
                  {CONFIG.challenges.heading}
                </h2>
              </div>
              {/* ✨ Italic subhead on the right — mirrors reference */}
              <p className="ip-challenges__subhead">
                {CONFIG.challenges.subhead}
              </p>
            </div>

            {/* Cards grid */}
            <div className="ip-cards">
              {CONFIG.challenges.cards.map((card, i) => (
                <article
                  key={i}
                  className="ip-card reveal"
                  style={{ "--delay": `${0.06 + i * 0.07}s` }}
                >
                  {/* ✨ Gold top bar grows on hover */}
                  <div className="ip-card__bar" aria-hidden="true" />
                  {/* ✨ Watermark symbol */}
                  <span className="ip-card__wm" aria-hidden="true">{card.symbol}</span>
                  {/* ✨ Card number */}
                  <span className="ip-card__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="ip-card__body">
                    <span className="ip-card__sym" aria-hidden="true">{card.symbol}</span>
                    <h3 className="ip-card__title">{card.title}</h3>
                    <p  className="ip-card__desc">{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SERVICES — tab layout*/}
        <section className="ip-services">
          <div className="container">

            <div className="ip-services__header reveal">
              <span className="section-label">{CONFIG.services.label}</span>
              <h2 className="ip-services__heading">{CONFIG.services.heading}</h2>
            </div>

            <div className="ip-services__layout reveal delay-2">

              {/* ── Tab list (left rail) ───────────────────── */}
              <div className="ip-tab-rail" role="tablist" aria-label="Services">
                {CONFIG.services.items.map(svc => (
                  <button
                    key={svc.id}
                    role="tab"
                    aria-selected={svc.id === activeTab}
                    aria-controls={`ip-panel-${svc.id}`}
                    className={`ip-tab${svc.id === activeTab ? " ip-tab--active" : ""}`}
                    onClick={() => setActiveTab(svc.id)}
                    tabIndex={svc.id === activeTab ? 0 : -1}
                  >
                    <span className="ip-tab__bar" aria-hidden="true" />
                    <span className="ip-tab__label">{svc.title}</span>
                    {/* ✨ Arrow visible on active */}
                    <svg className="ip-tab__arrow" width="25" height="25"
                         viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                         aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                ))}
              </div>

              {/* ── Content panel (right) ─────────────────── */}
              <div
                id={`ip-panel-${activeService.id}`}
                role="tabpanel"
                className="ip-service-panel"
                key={activeTab}  /* ⚠️ key reset triggers re-animation */
              >
                {/* ✨ Watermark number behind content */}
                <span className="ip-service-panel__wm" aria-hidden="true">
                  {String(CONFIG.services.items.findIndex(s => s.id === activeTab) + 1).padStart(2, "0")}
                </span>

                <h3 className="ip-service-panel__title">{activeService.title}</h3>
                <p  className="ip-service-panel__desc">{activeService.description}</p>

                {/* Tags */}
                <div className="ip-service-panel__tags">
                  {activeService.tags.map(t => (
                    <span key={t} className="ip-service-tag">{t}</span>
                  ))}
                </div>

                {/* ✨ CTA link */}
                <a href="/contact" className="ip-service-panel__cta">
                  Discuss this service
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="2"
                       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </div>

            </div>
          </div>
        </section>


        <section className="ip-caps">
          <div className="container">

            <div className="ip-caps__header reveal">
              <div>
                <span className="section-label">{CONFIG.capabilities.label}</span>
                <h2 className="ip-caps__heading">{CONFIG.capabilities.heading}</h2>
              </div>
              <p className="ip-caps__sub">{CONFIG.capabilities.sub}</p>
            </div>

            <div className="ip-caps__grid">
              {CONFIG.capabilities.items.map((cap, i) => (
                <div
                  key={i}
                  className="ip-cap reveal"
                  style={{ "--delay": `${0.06 + i * 0.07}s` }}
                >
                  {/* ✨ Large symbol */}
                  <div className="ip-cap__icon" aria-hidden="true">
                    {cap.symbol}
                  </div>
                  <span className="ip-cap__title">{cap.title}</span>

                  {/* ✨ Hover underline */}
                  <span className="ip-cap__underline" aria-hidden="true" />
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
              <h2 className="ip-cta-strip__heading">
                {CONFIG.cta.heading}
              </h2>
              <p className="ip-cta-strip__sub">{CONFIG.cta.sub}</p>
            </div>

            <a href={CONFIG.cta.btn.href} className="ip-cta-strip__btn">
              {CONFIG.cta.btn.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2"
                   strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}