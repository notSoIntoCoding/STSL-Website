import { useEffect, useRef } from "react";
import "../Industries.css"

const CONFIG = {
  hero: {
    tag:     "Compliance for Life Sciences",
    heading: ["Institiutional-Grade Compliance built for", "Patient Trust"],
    sub:     "Safegaurd clinical data, automate HIPAA/GxP workflows, and streamline audit readiness across digital, biotech, and pharmaceuticals- all on one secur platform.",
    bgClass: "hero--banking",
  },

  overview: {
    label:   "The Healthcare & Pharma Landscape",
    heading: "Protecting life-saving innovations in an era of unprecedented data scrunity",
    body: [
      "As heathcare providers adopt digital health tools and pharmaceuticals companies leverage AI for drugs discovery, the risk surface expands exponentially. Staying compliant with HIPPA, HITECH, GxP and global privacy mandates is no longer just a legal obligation- it is a critical componentof the patient safety",
      "Our platform automates the heavy lifting of the security compliance, protecing you reputation so you can focus on advancing human health",
    ],
    stats: [
      { value: "", label: ""},
      { value: "", label: ""},
      { value: "", label: ""},
      { value: "", label: ""},
    ],
  },

  challenges: {
    label:   "Our Technological Expertise",
    heading: "The bedrock of banking information security.",
    subhead: "Security curtain for digital ops",
    cards: [
      {
        title:  "Proliferation of Unsecured PHI",
        body:   "Tracking and securing Protected Health Information (PHI) across fragmented tekemedicine apps, cloud storage and portable IoT devices.",
        symbol: "⚕️",
      },
      {
        title:  "Rigid Gxp Validation Rules",
        body:   "Mantain strict software validation standards (GMP, GLP, GCP) required by regulatory bodies like the FDA without staling development cycles.",
        symbol: "💊",
      },
      {
        title:  "High-Targeted cyber vulnerabilites",
        body:   "Defending againt aggressive ransomware attacks that target legacy hospitals systems and sensitive medical records.",
        symbol: "➕",
      },
      {
        title:  "Cloud Architecture Drift",
        body:   "Misconfiguration during rapid cloud scalability that accidentally expose patient databasees or clinical trial endpoints to the public web.",
        symbol: "🧬",
      },
      {
        title:  "Global Clinical Trial Fragmentation",
        body:   "Managin conflict regionals laws-like navigating EU GDPR data localization while simulation running a global clinical drug trail.",
        symbol: "💉",
      },
      {
        title:  "Complex Vendor Ecosystem",
        body:   "Ensuring that every third-party contractor lab patner, and SaaS provider signs and adheres to strict Busniess Assoicate Agreement (BAAs)",
        symbol: "🔬",
      },
    ],
  },

  services: {
    label:   "Where We Help",
    heading: "Certification authority and advisory.",
    items: [
      {
        id:    "1",
        title: "Automated PHI Boundary Mapping",
        description: "Automatically discover and mao where Protected Health Information flows through your cloud infrastructure to ensure total isolation and encryption.",
        tags:  ["", "", "", ""],
      },
      {
        id:    "2",
        title: "Continous HIPAA & HITECH Monitoring",
        description: "Move away from the manual checklist. Our platform monitors your infrastructure 24/7 aganist HIPPA Security Rules and HIPPA Security Rules and instantly flags any violations",
        tags:  ["", "", "", ""],
      },
      {
        id:    "3",
        title: "Streamlined GxP Software Validation",
        description: "Automate the continous gathering of evidence required to prove your software maintains data integrity and meets FDA 21 CFR part 11 requirements",
        tags:  ["", "", "",""],
      },
      {
        id:    "4",
        title: "Vendor Risk & BAA Tracking",
        description: "Stramline Third-party risk assessments specifically for health-tech vendors, managing and tracking vitual Business ASsociate Agreements (BAA) effortlessly",
        tags:  ["", "", "", ""],
      },
      {
        id:    "5",
        title: "Auditor-Ready 'Single Source of Truth'",
        description: "Strategic advisory services helping banks navigate complex regulatory landscapes, architect secure systems, and build long-term security roadmaps aligned with business objectives.",
        tags:  ["", "", ""],
      },
      {
        id:    "6",
        title: "Health-Centric Policy Enforcement",
        description: "Easily build, deploy, and enforce specialized security and privacy policies designed specifically for hospitals and clinical operations",
        tags:  ["", "", ""],
      },
    ],
  },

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

export default function HP() {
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
                key={activeTab}  
              >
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