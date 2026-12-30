import { useEffect, useRef } from "react";
import "../Industries.css"

const CONFIG = {
  hero: {
    tag:     "Education and Research",
    heading: ["Institutional Compliance safegaurds", "IP & secures grants."],
    sub:     "Safeguard student privacy, automate research security workflows, and protect high-value IP across universities, laboratories, and edtech platforms—all on one unified compliance engine.",
    bgClass: "hero--banking",
  },

  /* ── 2. OVERVIEW ───────────*/
  overview: {
    label:   "The Academic & Research ",
    heading: "Securing the frontiers of innovation without stalling academic freedom.",
    body: [
      "Higher education institutions and research organizations are unique ecosystems where open collaboration must coexist with ironclad data security. Between managing vast amounts of student data and executing government-funded research, compliance with frameworks like FERPA, NIST SP 800-171, and global privacy laws has become a prerequisite for institutional survival.",
      "Our platform simplifies and automates compliance controls, protecting your research funding and institutional reputation so your faculty can focus on the next big breakthrough.",
    ],
    stats: [
      { value: "25+", label: " education sectors"         },
      { value: "PCI DSS", label: "Certified authority" },
      { value: "15+",  label: "compliances"},
      { value: "95", label: "label"           },
    ],
  },

  challenges: {
    label:   "Our Technological Expertise",
    heading: "The bedrock of banking information security.",
    subhead: "Security curtain for digital ops",
    cards: [
      {
        title:  "High-Stakes Grant Eligibility",
        body:   "Risking the loss of critical federal or private research funding due to a failure to meet strict cybersecurity mandates like NIST or CMMC.",
        symbol: "🎓",
      },
      {
        title:  "Decentralized IT Environments",
        body:   "Securing fragmented university infrastructure where individual departments, labs, and student networks manage their own independent IT setups.",
        symbol: "📚",
      },
      {
        title:  "High-Value IP Theft",
        body:   "Defending cutting-edge, proprietary research data from sophisticated, state-sponsored cyber espionage and ransomware attacks.",
        symbol: "💻",
      },
      {
        title:  "Massive Third-Party Vendor Risks",
        body:   "Vetting and monitoring hundreds of edtech tools, administrative platforms, and external research software providers used across campus.",
        symbol: "🏆",
      },
      {
        title:  "Transient User Populations",
        body:   "Managing data access and identity controls for thousands of students, faculty, and temporary researchers cycling through campus networks every semester.",
        symbol: "📋",
      },
      {
        title:  "Conflicting Compliance Mandates",
        body:   "Simultaneously balancing student privacy rights (FERPA) with financial aid security (FTC Safeguards) and medical research privacy (HIPAA).",
        symbol: "💡",
      },
    ],
  },

  services: {
    label:   "Where We Help",
    heading: "Certification authority and advisory.",
    items: [
      {
        id:    "1",
        title: "Controlled Unclassified Information (CUI) Protection",
        description: "Drop the manual checklists. Our platform monitors your hybrid or cloud infrastructure 24/7, continuously checking controls against FERPA, NIST SP 800-171, and SOC 2.",
        tags:  ["", "", "", ""],
      },
      {
        id:    "2",
        title: "Continuous Framework Monitoring (NIST & FERPA)",
        description: "Drop the manual checklists. Our platform monitors your hybrid or cloud infrastructure 24/7, continuously checking controls against FERPA, NIST SP 800-171, and SOC 2.",
        tags:  ["", "", "", ""],
      },
      {
        id:    "3",
        title: "Grant-Ready Evidence Collection",
        description: "Automate the continuous gathering of security logs, configurations, and administrative evidence required to prove compliance during grant applications and audits.",
        tags:  ["Security Awareness", "Phishing Simulation", "Executive Training"],
      },
      {
        id:    "4",
        title: "EdTech & Vendor Risk Assessment",
        description: "Streamline third-party risk assessments specifically for educational software, ensuring vendors adhere to institutional privacy standards.",
        tags:  ["", "", "", ""],
      },
      {
        id:    "5",
        title: "Multi-Tenant / Departmental Dashboards",
        description: "Provide individual research labs, central IT, and internal auditors with a clean, read-only view of their specific compliance health.",
        tags:  ["", "", ""],
      },
      {
        id:    "6",
        title: "Academic & Data Privacy Policy Enforcement",
        description: "Proprietary tools including card data scanners, SAQ managers, and compliance dashboards purpose-built for the payment card and banking ecosystem.",
        tags:  ["", "", ""],
      },
    ],
  },

  /* ── 5. CAPABILITIES ──────────────────────────────────────
     6items (2×3 or 3×2 grid).                  */
  capabilities: {
    label:   "Full Spectrum Coverage",
    heading: "Everything you need, under one roof.",
    sub:     "Explore our services that promise secured data and banking practices.",
    items: [
      { title: "Certification & Assessment", symbol: "✦" },
      { title: "Managed Security Services",  symbol: "◉" },
      { title: "Training Services",          symbol: "⬡" },
      { title: "Security Testing",           symbol: "Δ" },
      { title: "Security Products",          symbol: "⊕" },
      { title: "Security Consulting",        symbol: "Ψ" },
    ],
  },

  /* ── 6. CTA STRIP ─────────────────────────────────────────   */
  cta: {
    tag:     "Talk to us for a",
    heading: "Secure Tomorrow",
    sub:     "Stay ahead of the evolving data breach and cybercrime landscape.",
    btn:     { label: "Contact Us", href: "/aboutUs/contactUs" },
  },
};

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
import { useState } from "react";

export default function Education() {
  const pageRef    = useRef(null);
  const [activeTab, setActiveTab] = useState(CONFIG.services.items[0].id);
  useReveal(pageRef);

  const activeService = CONFIG.services.items.find(s => s.id === activeTab);

  return (
    <>
      <main className="ip-page" ref={pageRef}>

        {/* hero */}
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

        {/* 2. OVERVIEW —*/}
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