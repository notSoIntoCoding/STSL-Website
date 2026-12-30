import { useState, useEffect, useRef } from "react";

import "../WhySecurWires.css";

const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Why SecurWires",
    heading: ["Built on Trust,", "Driven by Purpose."],
    sub: "We help you stay compliant and protected from cyber security threats. From simple PCI-DSS checks to full penetration tests, we help keep systems safe, so your business can grow securely.",
  },

  /* ── 2. Why Choose Us ──────────────────────────────────── */
  foundation: {
    label: "Why Choose Us",
    mission: {
      heading: "Continuous Proof Of Security",
      body: "Security shouldn’t be a once-a-year exercise. We help you continuously identify vulnerabilities, assess your security posture, and act on emerging risks before they escalate. With data-driven insights and ongoing assurance, you can make informed security decisions with confidence, day after day.",
    },
    vision: {
      heading: "Fast Automated Incident Defence",
      body: "Cyber threats are inevitable, and your reaction to them must be even faster. With our automated systems, you can quickly isolate the breach and prevent any disruption to your business processes and data. ",
    },
// cards
    values: [
      {
        title: "Assured Compliance",
        body: "Pass your audits easily. We guide you through IATA, PCI-DSS, and ISO requirements without any stress.",
        symbol: "⬡",
      },
      {
        title: "Cyber Attack Prep",
        body: "Train your systems to handle attacks, recover quickly, and keep your critical operations running smoothly.",
        symbol: "◉",
      },
      {
        title: "Smart Security Defence",
        body: "Rely on our experienced security experts to identify hidden vulnerabilities and proactively protect your business from evolving threats.",
        symbol: "✦",
      },
      {
        title: "Global Business Scale",
        body: "Expand internationally with security tools and compliance standards built to support worldwide growth.",
        symbol: "∿",
      },
      {
        title: "Private Business Value    ",
        body: "Protect your corporate investments and boost your company’s market value with strong security practices.",
        symbol: "Δ",
      },
      {
        title: "Smart Identity Access",
        body: "Manage access rights effortlessly using clear identity controls that protect sensitive user data.",
        symbol: "Ψ",
      },
    ],
  },

  /* ── 3. BUILD FOR GROWTH ───────────────────────────────────── */
  whyUs: {
    label: "Built For Growth",
    proposition: {
      heading: "Complete Resiliency for Your Business Growth",
      body: "We offer automated threat response and continuous compliance monitoring to keep your networks secure, your team focused on innovation, and your customer data safe from the ever-evolving threats of the digital world without hindering day-to-day operations.",
      stat: { value: "95.8%", label: "Audit Pass Rate" },
    },
    /* ⚙️ Differentiators — keep 4–6 for clean layout */
    differentiators: [
      {
        title: "Fast Threat Containment",
        body: "Isolate infected devices instantly to prevent attacks from spreading through your main network.",
        symbol: "01",
      },
      {
        title: "Clear Security ROI",
        body: "Lower your audit costs and save manual working hours with efficient automated testing tools.",
        symbol: "02",
      },
      {
        title: "Safe Industrial Tech",
        body: "Keep operational technology and critical infrastructure online and secure from external hackers.",
        symbol: "03",
      },
      {
        title: "Modern Mobility Systems",
        body: "Protect logistics, connected transport, and customer payment systems with real-time defensive checks.",
        symbol: "04",
      },
    ],
    approach: {
      heading: "Complete Security for Modern Companies",
      body: "We handle complex security regulations so you can focus entirely on running your business and serving your customers safely.",
      steps: [
        "Fast automated threat containment in just seconds.",
        "Continuous audit proof available whenever you need it.",
        "Clear ROI that cuts manual work and costs.",
        "Smart user identity management built for scaling teams.",
      ],
    },
  },

  /* ── 4. INDUSTRY EXPERTISE ──────────────────────────────── */
  expertise: {
    label: "Industry Expertise",
    industries: [
      { name: "Payment Service Providers", icon: "◈" },
      { name: "IATA Travel Agencies & Aviation", icon: "⊕" },
      { name: "Financial Services & Banking", icon: "✦" },
      { name: "Healthcare & Lifesciences", icon: "◉" },
      { name: "Industrial Operations & Manufacturing", icon: "⬡" },
      { name: "Logistics & Mobility Solutions", icon: "∿" },
      { name: "IT / ITES", icon: "Δ" },
      { name: "High-Growth SaaS & Tech Firms", icon: "Ψ" },
    ],
    challenges: {
      heading: "Industry Challenges We Solve",
      items: [
        {
          title: "Complex Regulations",
          body: "We take the confusion out of compliance standards like PCI-DSS, ISO, and regional privacy rules.",
        },
        {
          title: "Hidden System Security Gaps",
          body: "Our regular VAPT testing reveals system weak points before malicious hackers can exploit them.",
        },
        {
          title: "Slow Incident Response",
          body: "Replace slow manual security fixes with instant automated tools that stop attacks immediately.",
        },
      ],
    },
    impact: [
      { value: "2s", label: "Response Time" },
      { value: "100%", label: "Audit Ready" },
      { value: "24/7", label: "Active Defence" },
      { value: "50%", label: "Cost Saved" },
    ],
  },

  /* ── 5. SUCCESS & RECOGNITION ───────────────────────────── */
  success: {
    label: "How We Help",

    stories: [
      {
        title: "Reimagining Financial Services Delivery",
        sub:
        "Secure your payment gateways, digital banking apps, and financial data with streamlined, PCI-compliant frameworks.",
      },
      {
        title: "Transforming Industrial Operations Safely",
        sub:
        "Safeguard your plant machinery, supply chains, and core infrastructure against critical digital disruptions.",
      },
      {
        title: "Strengthening Modern Healthcare Systems",
        sub:
        "Protect confidential patient records while keeping your medical technology platforms secure and fully compliant.",
      },
    ],
    /* ⚙️ Case studies — 3 recommended */
    cases: [
      {
        tag: "Fast",
        title: "Immediate Threat Response",
        result: "",
        body: "Instantly block unauthorized access to your databases the moment a threat is detected.",
      },
      {
        tag: "Proven",
        title: "On-Demand Compliance Reports",
        result: "",
        body: "Easily generate shareable security reports for partners and auditors in just a few clicks.",
      },
      {
        tag: "Smart",
        title: "Agentic Identity Controls",
        result: "",
        body: "Ensure the right people have access to critical company files with smart permissions.",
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
export default function ValuedProp() {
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
              <h3 className="ab-sub-heading">Key Security Features</h3>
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

        {/* 5. FEEDBACK */}
        <section className="ab-success">
          <div className="ab-success__glow" aria-hidden="true" />
          <div className="container">
            <div className="ab-sec-header reveal">
              <span className="section-label">{CONFIG.success.label}</span>
            </div>

            {/* A — Testimonials */}
            <div className="ab-testimonials reveal delay-1">
              <h3 className="ab-sub-heading">Total Protection Made Simple</h3>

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
                  <p className="ab-fifthSection__title">
                    {CONFIG.success.stories[activeStory].title}
                  </p>

                  <p className="ab-fifthSection__sub">
                    {CONFIG.success.stories[activeStory].sub}
                  </p>
                  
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
              <h3 className="ab-sub-heading">Our Core Standards</h3>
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
