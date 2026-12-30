import { useState, useEffect, useRef } from "react";

/* */
const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "About Us",
    heading: ["Building trust through ", "expert solutions"],
    sub: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
    bgClass: "hero--services",
  },

  /* ── 2. WHY IT MATTERS ──────────────────────────────────── */
  whyMatters: {
    label: "Why It Matters",
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    /* ⚙️ Wide card — the lead statement */
    wide: {
      tag: "The Stakes",
      title: "Lorem ipsum dolor sit amet consectetur.",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.",
      stat: { value: "$4.5M", label: "Average breach cost in 2025" },
    },
    /* ⚙️ Two vertical cards below — height/width controlled by you in CSS */
    verticals: [
      {
        tag: "Speed",
        title: "Lorem ipsum dolor sit amet.",
        body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
        stat: { value: "277", label: "Avg. days to detect a breach" },
      },
      {
        tag: "Trust",
        title: "Lorem ipsum dolor sit amet.",
        body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed perspiciatis unde omnis iste natus.",
        stat: { value: "83%", label: "Customers who'd leave after a breach" },
      },
    ],
  },

  /* ── 3. HOW WE HELP — horizontal process rows (not cards) ── */
  howWeHelp: {
    label: "How We Help",
    heading: "Capabilities & Approach",
    sub: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt.",

    steps: [
      {
        num: "01",
        title: "Assess",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.",
        tags: ["Risk Assessment", "Gap Analysis", "Maturity Scoring"],
      },
      {
        num: "02",
        title: "Architect",
        body: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse.",
        tags: ["Zero Trust Design", "Network Architecture", "Cloud Security"],
      },
      {
        num: "03",
        title: "Implement",
        body: "Cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        tags: ["Deployment", "Integration", "Change Management"],
      },
      {
        num: "04",
        title: "Monitor",
        body: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore.",
        tags: ["24/7 SOC", "SIEM", "Threat Hunting"],
      },
      {
        num: "05",
        title: "Respond",
        body: "Veritatis et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia.",
        tags: ["Incident Response", "Forensics", "Recovery Planning"],
      },
    ],
  },

  /* ── 4. BUSINESS IMPACT — ──── */
  businessImpact: {
    label: "Business Impact",
    heading: "Outcomes & Benefits",
    sub: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.",
    /*  */
    outcomes: [
      {
        stat: "62%",
        title: "Reduced Incident Response Time",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        stat: "3.4×",
        title: "Faster Compliance Readiness",
        body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure.",
      },
      {
        stat: "41%",
        title: "Lower Total Security Spend",
        body: "Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat.",
      },
      {
        stat: "98%",
        title: "Client Retention Rate",
        body: "Non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error.",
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
      { threshold: 0.08 },
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

/*    PAGE COMPONENT */
export default function AnalystRelation() {
  const pageRef = useRef(null);
  const [openStep, setOpenStep] = useState(0);
  useReveal(pageRef);

  return (
    <>
      <main className="sv-page" ref={pageRef}>
        {/* 1. HERO — */}
        <section className={`sv-hero ${CONFIG.hero.bgClass}`}>
          <div className="sv-hero__glow" aria-hidden="true" />
          <div className="container sv-hero__inner">
            <span className="sv-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="sv-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}
              <br />
              <em className="sv-hero__heading--accent">
                {CONFIG.hero.heading[1]}
              </em>
            </h1>
            <p className="sv-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
            <div className="sv-hero__rule reveal delay-3" aria-hidden="true">
              <span className="sv-hero__rule-dot" />
              <span className="sv-hero__rule-line" />
              <span className="sv-hero__rule-dot" />
            </div>
          </div>
          <div className="sv-hero__scrim" aria-hidden="true" />
        </section>

        {/* Cards*/}
        <section className="sv-why">
          <div className="container">
            <div className="sv-why__header reveal">
              <span className="section-label">{CONFIG.whyMatters.label}</span>
              <h2 className="sv-why__heading">{CONFIG.whyMatters.heading}</h2>
            </div>

            {/* Wide card */}
            <div className="sv-wide-card reveal delay-1">
              <div className="sv-wide-card__bar" aria-hidden="true" />
              <div className="sv-wide-card__content">
                <span className="sv-wide-card__tag">
                  {CONFIG.whyMatters.wide.tag}
                </span>
                <h3 className="sv-wide-card__title">
                  {CONFIG.whyMatters.wide.title}
                </h3>
                <p className="sv-wide-card__body">
                  {CONFIG.whyMatters.wide.body}
                </p>
              </div>
              {/* ✨ Stat block on the right */}
              <div className="sv-wide-card__stat">
                <span className="sv-wide-card__stat-value">
                  {CONFIG.whyMatters.wide.stat.value}
                </span>
                <span className="sv-wide-card__stat-label">
                  {CONFIG.whyMatters.wide.stat.label}
                </span>
              </div>
            </div>

            {/* Two vertical cards */}
            <div className="sv-vert-row">
              {CONFIG.whyMatters.verticals.map((v, i) => (
                <div
                  key={i}
                  className="sv-vert-card reveal"
                  style={{ "--delay": `${0.1 + i * 0.08}s` }}
                >
                  <span className="sv-vert-card__wm" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="sv-vert-card__tag">{v.tag}</span>
                  <h3 className="sv-vert-card__title">{v.title}</h3>
                  <p className="sv-vert-card__body">{v.body}</p>
                  <div className="sv-vert-card__stat">
                    <span className="sv-vert-card__stat-value">
                      {v.stat.value}
                    </span>
                    <span className="sv-vert-card__stat-label">
                      {v.stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/*  */}
        <section className="sv-help">
          <div className="container">
            <div className="sv-help__header reveal">
              <span className="section-label">{CONFIG.howWeHelp.label}</span>
              <h2 className="sv-help__heading">{CONFIG.howWeHelp.heading}</h2>
              <p className="sv-help__sub">{CONFIG.howWeHelp.sub}</p>
            </div>

            <div className="sv-steps reveal delay-2">
              {/* ✨ Vertical spine line behind the numbers */}
              <div className="sv-steps__spine" aria-hidden="true" />

              {CONFIG.howWeHelp.steps.map((step, i) => {
                const isOpen = openStep === i;
                return (
                  <div
                    key={i}
                    className={`sv-step${isOpen ? " sv-step--open" : ""}`}
                  >
                    <button
                      className="sv-step__row"
                      onClick={() => setOpenStep(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`sv-step-panel-${i}`}
                    >
                      {/* Number node on the spine */}
                      <span className="sv-step__num" aria-hidden="true">
                        {step.num}
                      </span>

                      <span className="sv-step__title">{step.title}</span>

                      {/* Plus/minus toggle */}
                      <span className="sv-step__toggle" aria-hidden="true">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line
                            x1="5"
                            y1="12"
                            x2="19"
                            y2="12"
                            className="sv-step__toggle-h"
                          />
                          <line
                            x1="12"
                            y1="5"
                            x2="12"
                            y2="19"
                            className="sv-step__toggle-v"
                          />
                        </svg>
                      </span>
                    </button>

                    {/* Expandable panel */}
                    <div
                      id={`sv-step-panel-${i}`}
                      className="sv-step__panel"
                      style={{ maxHeight: isOpen ? "240px" : "0px" }}
                    >
                      <div className="sv-step__panel-inner">
                        <p className="sv-step__body">{step.body}</p>
                        <div className="sv-step__tags">
                          {step.tags.map((t) => (
                            <span key={t} className="sv-step__tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* */}
        <section className="sv-impact">
          <div className="sv-impact__glow" aria-hidden="true" />
          <div className="container">
            <div className="sv-impact__header reveal">
              <span className="section-label">
                {CONFIG.businessImpact.label}
              </span>
              <h2 className="sv-impact__heading">
                {CONFIG.businessImpact.heading}
              </h2>
              <p className="sv-impact__sub">{CONFIG.businessImpact.sub}</p>
            </div>

            <div className="sv-outcomes">
              {/* ✨ Central spine line */}
              <div className="sv-outcomes__spine" aria-hidden="true" />

              {CONFIG.businessImpact.outcomes.map((o, i) => (
                <div
                  key={i}
                  className={`sv-outcome${i % 2 === 0 ? " sv-outcome--left" : " sv-outcome--right"} reveal`}
                  style={{ "--delay": `${0.08 + i * 0.1}s` }}
                >
                  {/* Spine node */}
                  <span className="sv-outcome__node" aria-hidden="true" />

                  <div className="sv-outcome__card">
                    <span className="sv-outcome__stat">{o.stat}</span>
                    <h3 className="sv-outcome__title">{o.title}</h3>
                    <p className="sv-outcome__body">{o.body}</p>
                  </div>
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
