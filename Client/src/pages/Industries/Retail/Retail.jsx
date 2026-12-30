import { useState, useEffect, useRef } from "react";
import "../Industries.css"

const CONFIG = {

  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag:     "Telecom Sector",
    heading: ["Telecom & Network", "Infrastructure Security"],
    sub:     "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Securing critical communications infrastructure for the connected world.",
    bgClass: "hero--telecom",
  },

  /* ── 2. OVERVIEW ────────────────────────────────────────── */
  overview: {
    label:   "Information Security for Telecom Sectors",
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquip.",
    body: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    ],
    stats: [
      { value: "300+", label: "Telcos secured"        },
      { value: "ISO",  label: "27001 certified"       },
      { value: "10+",  label: "Years in Telecom"      },
      { value: "24/7", label: "SOC monitoring"        },
    ],
  },

  /* ── 3. CHALLENGES ──────────────────────────────────────── */
  challenges: {
    label:   "Our Technological Expertise",
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    subhead: "Security for critical network ops",
    cards: [
      {
        title:  "Lorem Ipsum Challenge One",
        body:   "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
        symbol: "📡",
      },
      {
        title:  "Lorem Ipsum Challenge Two",
        body:   "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.",
        symbol: "🌐",
      },
      {
        title:  "Lorem Ipsum Challenge Three",
        body:   "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.",
        symbol: "📱",
      },
      {
        title:  "Lorem Ipsum Challenge Four",
        body:   "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed perspiciatis.",
        symbol: "☁️",
      },
      {
        title:  "Lorem Ipsum Challenge Five",
        body:   "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione.",
        symbol: "🔒",
      },
      {
        title:  "Lorem Ipsum Challenge Six",
        body:   "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi.",
        symbol: "📊",
      },
    ],
  },

  /* ── 4. SERVICES ────────────────────────────────────────── */
  services: {
    label:   "Where We Help",
    heading: "Lorem ipsum dolor sit amet, consectetur.",
    items: [
      {
        id:    "network",
        title: "Network Security Assessment",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.",
        tags:  ["Network VAPT", "5G Security", "SS7 Audit", "Core Network"],
      },
      {
        id:    "managed",
        title: "Managed Security Services",
        description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed perspiciatis.",
        tags:  ["24/7 SOC", "SIEM", "Threat Intel", "Incident Response"],
      },
      {
        id:    "compliance",
        title: "Compliance & Regulatory",
        description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem.",
        tags:  ["TRAI", "ISO 27001", "NIS2", "GDPR"],
      },
      {
        id:    "testing",
        title: "Security Testing",
        description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
        tags:  ["VAPT", "Red Team", "App Security", "API Testing"],
      },
      {
        id:    "consulting",
        title: "Security Consulting",
        description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure reprehenderit qui voluptate velit.",
        tags:  ["CISO Advisory", "Architecture Review", "Risk Management"],
      },
      {
        id:    "training",
        title: "Training & Awareness",
        description: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
        tags:  ["Security Awareness", "Phishing Sim", "Executive Training"],
      },
    ],
  },

  /* ── 5. CAPABILITIES ────────────────────────────────────── */
  capabilities: {
    label:   "Full Spectrum Coverage",
    heading: "Lorem ipsum dolor sit amet, consectetur.",
    sub:     "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
    items: [
      { title: "Network Security Assessment", symbol: "✦" },
      { title: "Managed Security Services",   symbol: "◉" },
      { title: "Compliance & Regulatory",     symbol: "⬡" },
      { title: "Security Testing",            symbol: "Δ" },
      { title: "Security Consulting",         symbol: "⊕" },
      { title: "Training & Awareness",        symbol: "Ψ" },
    ],
  },

  /* ── 6. CTA STRIP ───────────────────────────────────────── */
  cta: {
    tag:     "Talk to us for a",
    heading: "Secure Tomorrow",
    sub:     "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.",
    btn:     { label: "Contact Us", href: "/contact" },
  },

  /* ── 7. CONTACT STRIP ─────────────── */
  contact: {
    label:    "Get in Touch",
    heading:  "Let's build something worth protecting.",
    sub:      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reach out and our team will respond within one business day.",
    office: {
      name:    "YourFirm Technologies & Services",
      /* ⚙️ Update with real address */
      address: ["123 Cyber Park, Tower A", "Navi Mumbai, Maharashtra 400614", "India"],
      phone:   "+91 22 1234 5678",
      email:   "hello@yourfirm.com",
      hours:   "Mon – Fri, 9:00 AM – 6:30 PM IST",
    },
  },
};

/* ── Scroll reveal hook ──────────────────────────────────── */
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

/* PAGE COMPONENT */
export default function Retail() {
  const pageRef    = useRef(null);
  const [activeTab, setActiveTab] = useState(CONFIG.services.items[0].id);
  useReveal(pageRef);

  const activeService = CONFIG.services.items.find(s => s.id === activeTab);

  return (
    <>
      <main className="ip-page tp-page" ref={pageRef}>

        {/* 1. HERO */}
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

        {/* 2. OVERVIEW  */}
        <section className="ip-overview">
          <div className="container ip-overview__inner">
            <div className="ip-overview__left reveal">
              <span className="section-label">{CONFIG.overview.label}</span>
              <h2 className="ip-overview__heading">{CONFIG.overview.heading}</h2>
            </div>
            <div className="ip-overview__right reveal delay-2">
              {CONFIG.overview.body.map((para, i) => (
                <p key={i} className="ip-overview__body">{para}</p>
              ))}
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

        <section className="ip-challenges">
          <div className="container">
            <div className="ip-challenges__header reveal">
              <div className="ip-challenges__header-left">
                <span className="section-label">{CONFIG.challenges.label}</span>
                <h2 className="ip-challenges__heading">{CONFIG.challenges.heading}</h2>
              </div>
              <p className="ip-challenges__subhead">{CONFIG.challenges.subhead}</p>
            </div>
            <div className="ip-cards">
              {CONFIG.challenges.cards.map((card, i) => (
                <article
                  key={i}
                  className="ip-card reveal"
                  style={{ "--delay": `${0.06 + i * 0.07}s` }}
                >
                  <div className="ip-card__bar" aria-hidden="true" />
                  <span className="ip-card__wm" aria-hidden="true">{card.symbol}</span>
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
                  <div className="ip-cap__icon" aria-hidden="true">{cap.symbol}</div>
                  <span className="ip-cap__title">{cap.title}</span>
                  <span className="ip-cap__underline" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ══════════════════════════════════════════
            4. SERVICES
        ══════════════════════════════════════════ */}
        <section className="ip-services">
          <div className="container">
            <div className="ip-services__header reveal">
              <span className="section-label">{CONFIG.services.label}</span>
              <h2 className="ip-services__heading">{CONFIG.services.heading}</h2>
            </div>
            <div className="ip-services__layout reveal delay-2">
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
                    <svg className="ip-tab__arrow" width="14" height="14"
                         viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                         aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                ))}
              </div>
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


        {/* 6. CTA STRIP */}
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