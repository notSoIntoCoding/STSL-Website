import { useState, useEffect, useRef } from "react";

import "../WhySecurWires.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Global Capability",
    heading: ["Practical Security Built For ", "Growing Teams"],
    sub: "We help startups and mid-sized businesses handle security compliance, test their systems for vulnerabilities, and train their teams in modern cyber defense without complicated tools or high costs.",
  },

  /* ── 2. OUR FOUNDATION ──────────────────────────────────── */
  foundation: {
    label: "How We Help",
    mission: {
      heading: "Our Mission",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    },
    vision: {
      heading: "Our Vision",
      body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
    },
// cards
    values: [
      {
        title: "Integrity",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt.",
        symbol: "✦",
      },
      {
        title: "Innovation",
        body: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
        symbol: "◉",
      },
      {
        title: "Excellence",
        body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
        symbol: "⬡",
      },
      {
        title: "Partnership",
        body: "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.",
        symbol: "∿",
      },
      {
        title: "Transparency",
        body: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia.",
        symbol: "Δ",
      },
      {
        title: "Resilience",
        body: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. WHY CHOOSE US ───────────────────────────────────── */
  whyUs: {
    label: "Why Choose Us",
    proposition: {
      heading: "Our Value Proposition",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.",
      stat: { value: "15+", label: "Years of proven expertise" },
    },
    /* ⚙️ Differentiators — keep 4–6 for clean layout */
    differentiators: [
      {
        title: "Lorem Ipsum Differentiator One",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore.",
        symbol: "01",
      },
      {
        title: "Lorem Ipsum Differentiator Two",
        body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        symbol: "02",
      },
      {
        title: "Lorem Ipsum Differentiator Three",
        body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        symbol: "03",
      },
      {
        title: "Lorem Ipsum Differentiator Four",
        body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est.",
        symbol: "04",
      },
    ],
    approach: {
      heading: "Our Approach",
      body: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit.",
      steps: [
        "Lorem ipsum step one — consectetur adipiscing elit",
        "Lorem ipsum step two — sed do eiusmod tempor",
        "Lorem ipsum step three — ut labore et dolore",
        "Lorem ipsum step four — quis nostrud exercitation",
      ],
    },
  },

  /* ── 4. INDUSTRY EXPERTISE ──────────────────────────────── */
  expertise: {
    label: "Industry Expertise",
    industries: [
      { name: "BFSI", icon: "◈" },
      { name: "Healthcare", icon: "⊕" },
      { name: "Fin Tech", icon: "✦" },
      { name: "Retail", icon: "◉" },
      { name: "Manufacturing", icon: "⬡" },
      { name: "Telecom", icon: "∿" },
      { name: "IT / ITES", icon: "Δ" },
      { name: "Energy", icon: "Ψ" },
    ],
    challenges: {
      heading: "Industry Challenges We Solve",
      items: [
        {
          title: "Lorem Ipsum Challenge One",
          body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna.",
        },
        {
          title: "Lorem Ipsum Challenge Two",
          body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis.",
        },
        {
          title: "Lorem Ipsum Challenge Three",
          body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur.",
        },
      ],
    },
    impact: [
      { value: "500+", label: "Organisations secured" },
      { value: "99.9%", label: "Uptime SLA" },
      { value: "$0", label: "Client breaches post-engagement" },
      { value: "48hr", label: "Average response time" },
    ],
  },

  /* ── 5. SUCCESS & RECOGNITION ───────────────────────────── */
  success: {
    label: "Success & Recognition",
    /* ⚙️ Client success stories — 3 recommended */
    stories: [
      {
        quote:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.",
        author: "Lorem Ipsum, CISO",
        company: "Lorem Corp",
        industry: "BFSI",
      },
      {
        quote:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.",
        author: "Lorem Ipsum, CTO",
        company: "Ipsum Ltd",
        industry: "Healthcare",
      },
      {
        quote:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
        author: "Lorem Ipsum, CEO",
        company: "Dolor Inc",
        industry: "Fintech",
      },
    ],
    /* ⚙️ Case studies — 3 recommended */
    cases: [
      {
        tag: "BFSI",
        title: "Lorem ipsum dolor sit amet consectetur.",
        result: "62% reduction in incident response time",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        tag: "Healthcare",
        title: "Ut enim ad minim veniam quis nostrud.",
        result: "ISO 27001 certified in 90 days",
        body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.",
      },
      {
        tag: "Telecom",
        title: "Duis aute irure dolor in reprehenderit.",
        result: "Zero breaches across 3-year engagement",
        body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur.",
      },
    ],
  },

  /* ── 5. CTA / SUBSCRIBE ─────────────────────────────────── */
  cta: {
    tag: "Stay ahead of",
    heading: "The Next Disclosure",
    sub: "One email a month. No noise — just the audits and exploits worth your time.",
    placeholder: "you@company.com",
    btnLabel: "Subscribe",
  },
};

/* ── Scroll reveal ───────────────────────────────────────── */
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

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      x
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/* PAGE COMPONENT */
export default function GlobalCap() {
  const pageRef = useRef(null);
  const [activeStory, setActiveStory] = useState(0);
  useReveal(pageRef);

  /* ── Auto-advance testimonials ──────────────────────────── */
  useEffect(() => {
    const t = setInterval(
      () => setActiveStory((i) => (i + 1) % CONFIG.success.stories.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <main className="ab-page" ref={pageRef}>
        {/* 1. HERO */}
        <section className="ab-hero">
          <div className="ab-hero__glow" aria-hidden="true" />
          <div className="container ab-hero__inner">
            <span className="ab-hero__tag reveal">{CONFIG.hero.tag}</span>
            <h1 className="ab-hero__heading reveal delay-1">
              {CONFIG.hero.heading[0]}
              <br />
              <em className="ab-hero__heading--accent">
                {CONFIG.hero.heading[1]}
              </em>
            </h1>
            <p className="ab-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
            <div className="ab-hero__rule reveal delay-3" aria-hidden="true">
              <span className="ab-hero__rule-dot" />
              <span className="ab-hero__rule-line" />
              <span className="ab-hero__rule-dot" />
            </div>
          </div>
          <div className="ab-hero__scrim" aria-hidden="true" />
        </section>

        {/* 2. OUR FOUNDATION */}
        <section className="ab-foundation">
          <div className="container">
            <div className="ab-sec-header reveal">
              <span className="section-label">{CONFIG.foundation.label}</span>
            </div>

            {/* Mission + Vision */}
            <div className="ab-mv-row reveal delay-1">
              {[CONFIG.foundation.mission, CONFIG.foundation.vision].map(
                (item, i) => (
                  <div
                    key={i}
                    className={`ab-mv-card ab-mv-card--${i === 0 ? "mission" : "vision"}`}
                  >
                    <span className="ab-mv-card__num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3 className="ab-mv-card__heading">{item.heading}</h3>
                    <p className="ab-mv-card__body">{item.body}</p>
                    {/* ✨ Decorative quote mark */}
                    <span className="ab-mv-card__quote" aria-hidden="true">
                      "
                    </span>
                  </div>
                ),
              )}
            </div>

            {/* Core Values */}
            <div className="ab-values-header reveal">
              <span className="section-label">Core Values</span>
            </div>
            <div className="ab-values-grid">
              {CONFIG.foundation.values.map((v, i) => (
                <div
                  key={i}
                  className="ab-value reveal"
                  style={{ "--delay": `${0.06 + i * 0.07}s` }}
                >
                  <span className="ab-value__sym" aria-hidden="true">
                    {v.symbol}
                  </span>
                  <h4 className="ab-value__title">{v.title}</h4>
                  <p className="ab-value__body">{v.body}</p>
                  {/* ✨ Hover underline sweep */}
                  <span className="ab-value__line" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHY CHOOSE US */}
        <section className="ab-why">
          <div className="ab-why__glow" aria-hidden="true" />
          <div className="container">
            <div className="ab-sec-header reveal">
              <span className="section-label">{CONFIG.whyUs.label}</span>
            </div>

            {/* A — Value proposition banner */}
            <div className="ab-prop reveal delay-1">
              <div className="ab-prop__content">
                <h2 className="ab-prop__heading">
                  {CONFIG.whyUs.proposition.heading}
                </h2>
                <p className="ab-prop__body">{CONFIG.whyUs.proposition.body}</p>
              </div>
              <div className="ab-prop__stat">
                <span className="ab-prop__stat-value">
                  {CONFIG.whyUs.proposition.stat.value}
                </span>
                <span className="ab-prop__stat-label">
                  {CONFIG.whyUs.proposition.stat.label}
                </span>
              </div>
            </div>

            {/* B — Differentiators */}
            <div className="ab-diff-heading reveal">
              <h3 className="ab-sub-heading">What Makes Us Different</h3>
            </div>
            <div className="ab-diff-grid">
              {CONFIG.whyUs.differentiators.map((d, i) => (
                <div
                  key={i}
                  className="ab-diff reveal"
                  style={{ "--delay": `${0.05 + i * 0.07}s` }}
                >
                  <span className="ab-diff__num" aria-hidden="true">
                    {d.symbol}
                  </span>
                  <div className="ab-diff__content">
                    <h4 className="ab-diff__title">{d.title}</h4>
                    <p className="ab-diff__body">{d.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* C — Our Approach */}
            <div className="ab-approach reveal">
              <div className="ab-approach__left">
                <h3 className="ab-sub-heading">
                  {CONFIG.whyUs.approach.heading}
                </h3>
                <p className="ab-approach__body">
                  {CONFIG.whyUs.approach.body}
                </p>
              </div>
              <ol className="ab-approach__steps">
                {CONFIG.whyUs.approach.steps.map((step, i) => (
                  <li key={i} className="ab-approach__step">
                    <span className="ab-approach__step-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="ab-approach__step-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4. INDUSTRY EXPERTISE */}
        <section className="ab-expertise">
          <div className="container">
            <div className="ab-sec-header reveal">
              <span className="section-label">{CONFIG.expertise.label}</span>
              <h2 className="ab-expertise__heading">Industries We Serve</h2>
            </div>

            {/* A — Industry pills */}
            <div className="ab-industries reveal delay-1">
              {CONFIG.expertise.industries.map((ind, i) => (
                <div key={i} className="ab-industry">
                  <span className="ab-industry__icon" aria-hidden="true">
                    {ind.icon}
                  </span>
                  <span className="ab-industry__name">{ind.name}</span>
                </div>
              ))}
            </div>

            {/* B — Challenges */}
            <div className="ab-challenges">
              <h3 className="ab-sub-heading reveal">
                {CONFIG.expertise.challenges.heading}
              </h3>
              <div className="ab-ch-list">
                {CONFIG.expertise.challenges.items.map((ch, i) => (
                  <div
                    key={i}
                    className="ab-ch-item reveal"
                    style={{ "--delay": `${0.06 + i * 0.08}s` }}
                  >
                    <span className="ab-ch-item__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="ab-ch-item__title">{ch.title}</h4>
                      <p className="ab-ch-item__body">{ch.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* C — Business impact stats */}
            <div className="ab-impact reveal">
              {CONFIG.expertise.impact.map((s, i) => (
                <div key={i} className="ab-impact-stat">
                  <span className="ab-impact-stat__value">{s.value}</span>
                  <span className="ab-impact-stat__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SUCCESS & RECOGNITION */}|
        <section className="ab-success">
          <div className="ab-success__glow" aria-hidden="true" />
          <div className="container">
            <div className="ab-sec-header reveal">
              <span className="section-label">{CONFIG.success.label}</span>
            </div>

            {/* A — Testimonials */}
            <div className="ab-testimonials reveal delay-1">
              <h3 className="ab-sub-heading">Client Success Stories</h3>

              <div className="ab-testimonial-wrap">
                {/* ✨ Quote display */}
                <div
                  className="ab-testimonial"
                  key={activeStory}
                  aria-live="polite"
                >
                  <span className="ab-testimonial__mark" aria-hidden="true">
                    "
                  </span>
                  <p className="ab-testimonial__quote">
                    {CONFIG.success.stories[activeStory].quote}
                  </p>
                  <div className="ab-testimonial__author">
                    <span className="ab-testimonial__avatar" aria-hidden="true">
                      {CONFIG.success.stories[activeStory].author.charAt(0)}
                    </span>
                    <div>
                      <span className="ab-testimonial__name">
                        {CONFIG.success.stories[activeStory].author}
                      </span>
                      <span className="ab-testimonial__company">
                        {CONFIG.success.stories[activeStory].company}
                        <span className="ab-testimonial__industry">
                          {CONFIG.success.stories[activeStory].industry}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* ✨ Navigation dots */}
                <div
                  className="ab-testimonial__dots"
                  role="group"
                  aria-label="Testimonial navigation"
                >
                  {CONFIG.success.stories.map((_, i) => (
                    <button
                      key={i}
                      className={`ab-t-dot${i === activeStory ? " ab-t-dot--active" : ""}`}
                      onClick={() => setActiveStory(i)}
                      aria-label={`Story ${i + 1}`}
                      aria-current={i === activeStory}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* B — Case studies */}
            <div className="ab-cases-header reveal">
              <h3 className="ab-sub-heading">Case Studies</h3>
            </div>
            <div className="ab-cases-grid">
              {CONFIG.success.cases.map((c, i) => (
                <div
                  key={i}
                  className="ab-case reveal"
                  style={{ "--delay": `${0.06 + i * 0.08}s` }}
                >
                  {/* ✨ Gold top bar */}
                  <div className="ab-case__bar" aria-hidden="true" />
                  <span className="ab-case__tag">{c.tag}</span>
                  <h4 className="ab-case__title">{c.title}</h4>
                  <p className="ab-case__body">{c.body}</p>
                  {/* ✨ Result pill */}
                  <div className="ab-case__result">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {c.result}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA / SUBSCRIBE */}
        <section className="in-cta-strip">
          <div className="in-cta-strip__bg" aria-hidden="true" />
          <div className="container in-cta-strip__inner reveal">
            <div className="in-cta-strip__text">
              <span className="in-cta-strip__tag">{CONFIG.cta.tag}</span>
              <h2 className="in-cta-strip__heading">{CONFIG.cta.heading}</h2>
              <p className="in-cta-strip__sub">{CONFIG.cta.sub}</p>
            </div>

            <div className="in-cta-strip__form">
              <input
                type="email"
                className="in-cta-strip__input"
                placeholder={CONFIG.cta.placeholder}
                aria-label="Email address"
              />
              <button type="button" className="in-cta-strip__btn">
                {CONFIG.cta.btnLabel}
                <ArrowIcon />
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
