import { useState, useEffect, useRef, useMemo } from "react";
import "../Insights.css";


const CONFIG = {
  /* ── 1. HERO ────────────────────────────────────────────── */
  hero: {
    tag: "Insights",
    heading: ["Latest trends shaping ", "smarter decisions"],
    sub: "Audit findings, exploit post-mortems, and protocol design notes from engineers who spend their days inside other people's codebases — not syndicated news, not press releases.",
    bgClass: "in-hero--insights",
  },

  /* ── 2. OVERVIEW ────────────────────────────────────────── */
  overview: {
    label: "Overview",
    heading: "Written by the people doing the work",
    body: "Every piece here comes out of an actual engagement — a contract we audited, an incident we triaged at 2 a.m., a design pattern we kept watching break in production. If we haven't touched it directly, we don't publish on it.",
    stats: [
      { value: "240+", label: "Contracts audited" },
      { value: "38", label: "Chains covered" },
      { value: "19", label: "CVEs & disclosures" },
      { value: "6 yrs", label: "In production security" },
    ],
  },

  /* ── 3. FEATURED INSIGHTS ───────────────────────────────── */
  featured: {
    label: "Featured Insights",
    heading: "Latest from the audit floor",
    sub: "A running record of what we're finding, breaking, and fixing across live protocols.",
    lead: {
      category: "Post-Mortem",
      title: "Anatomy of a $12M Bridge Exploit: What the Validators Missed",
      excerpt:
        "A step-by-step reconstruction of a signature-replay bug that sat unnoticed for four months — and the three review gates that should have caught it.",
      date: "Jun 2026",
      readTime: "11 min read",
      href: "#",
    },
    grid: [
      {
        category: "Audit Notes",
        title: "Reentrancy Isn't Dead — It Just Moved to Callbacks",
        excerpt:
          "Why modern reentrancy guards miss composability-driven call patterns in cross-protocol vaults.",
        date: "May 2026",
        readTime: "6 min read",
        href: "#",
      },
      {
        category: "Protocol Design",
        title: "Formal Verification Still Skips the Parts That Break",
        excerpt:
          "Provers are excellent at the properties you remember to state. The gap is everything you didn't.",
        date: "May 2026",
        readTime: "8 min read",
        href: "#",
      },
      {
        category: "Key Management",
        title: "MPC Wallets Aren't a Silver Bullet — Here's the Threat Model",
        excerpt:
          "Threshold signing removes one failure mode and quietly introduces three others worth knowing about.",
        date: "Apr 2026",
        readTime: "7 min read",
        href: "#",
      },
      {
        category: "Audit Notes",
        title: "Oracle Lag: The Five-Block Window Nobody Prices In",
        excerpt:
          "A recurring finding across lending markets, and the guard rail that closes it for good.",
        date: "Mar 2026",
        readTime: "5 min read",
        href: "#",
      },
      {
        category: "Post-Mortem",
        title: "Governance Takeover Without a Single Exploited Line of Code",
        excerpt:
          "Sometimes the vulnerability isn't in the contract. It's in who was allowed to vote.",
        date: "Mar 2026",
        readTime: "9 min read",
        href: "#",
      },
      {
        category: "Protocol Design",
        title: "Rate Limits Are a Security Control, Not a UX Feature",
        excerpt:
          "Treating withdrawal caps as an afterthought is how a bug becomes a headline.",
        date: "Feb 2026",
        readTime: "6 min read",
        href: "#",
      },
    ],
  },

  /* ── 4. WHY OUR INSIGHTS ────────────────────────────────── */
  whyInsights: {
    label: "Why Our Insights",
    heading: "Research you can act on, not just read",
    sub: "Four things that separate a field note from marketing copy wearing a lab coat.",
    items: [
      {
        tag: "Practitioner-Written",
        title: "From the audit floor, not the newsroom",
        body: "Every author here has shipped a fix under pressure. The writing reflects that — specific, technical, and short on hedging.",
      },
      {
        tag: "Vendor-Neutral",
        title: "No tools to sell, no chains to favor",
        body: "We're not incentivized to recommend a stack. When something underperforms, we say so, including our own past recommendations.",
      },
      {
        tag: "Post-Incident, Not Predictive",
        title: "We write about what actually broke",
        body: "Speculative threat forecasting is cheap. We wait for the transaction hash, then work backwards from there.",
      },
      {
        tag: "Open Methodology",
        title: "Every finding links back to reproducible steps",
        body: "Where disclosure terms allow, we publish the reproduction path — not just the conclusion.",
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

/* ── Scroll reveal hook ──────────────────────────────────── */
function useReveal(ref, deps = []) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* Small inline icon — arrow, used on cards + CTA */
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
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/*    PAGE COMPONENT */
export default function ReseachWhitePapers() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState("All");

  const categories = useMemo(() => {
    const set = new Set(CONFIG.featured.grid.map((a) => a.category));
    return ["All", ...set];
  }, []);

  const visibleArticles = useMemo(() => {
    if (filter === "All") return CONFIG.featured.grid;
    return CONFIG.featured.grid.filter((a) => a.category === filter);
  }, [filter]);

  useReveal(pageRef, [filter]);

  return (
    <main className="in-page" ref={pageRef}>
      {/* 1. HERO */}
      <section className={`in-hero ${CONFIG.hero.bgClass}`}>
        <div className="in-hero__glow" aria-hidden="true" />
        <div className="container in-hero__inner">
          <span className="in-hero__tag reveal">{CONFIG.hero.tag}</span>
          <h1 className="in-hero__heading reveal delay-1">
            {CONFIG.hero.heading[0]}
            <br />
            <em className="in-hero__heading--accent">
              {CONFIG.hero.heading[1]}
            </em>
          </h1>
          <p className="in-hero__sub reveal delay-2">{CONFIG.hero.sub}</p>
          <div className="in-hero__rule reveal delay-3" aria-hidden="true">
            <span className="in-hero__rule-dot" />
            <span className="in-hero__rule-line" />
            <span className="in-hero__rule-dot" />
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW */}
      <section className="in-overview">
        <div className="container in-overview__inner">
          <div className="in-overview__text reveal">
            <span className="section-label">{CONFIG.overview.label}</span>
            <h2 className="in-overview__heading">
              {CONFIG.overview.heading}
            </h2>
            <p className="in-overview__body">{CONFIG.overview.body}</p>
          </div>

          <div className="in-overview__stats reveal delay-1">
            {CONFIG.overview.stats.map((s, i) => (
              <div className="in-stat" key={i}>
                <span className="in-stat__value">{s.value}</span>
                <span className="in-stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED INSIGHTS */}
      <section className="in-featured">
        <div className="container">
          <div className="in-featured__header reveal">
            <span className="section-label">{CONFIG.featured.label}</span>
            <h2 className="in-featured__heading">
              {CONFIG.featured.heading}
            </h2>
            <p className="in-featured__sub">{CONFIG.featured.sub}</p>
          </div>

          {/* Lead article */}
          <a
            href={CONFIG.featured.lead.href}
            className="in-lead-card reveal delay-1"
          >
            <div className="in-lead-card__meta">
              <span className="in-lead-card__category">
                {CONFIG.featured.lead.category}
              </span>
              <span className="in-lead-card__dot" aria-hidden="true" />
              <span className="in-lead-card__date">
                {CONFIG.featured.lead.date}
              </span>
              <span className="in-lead-card__dot" aria-hidden="true" />
              <span className="in-lead-card__read">
                {CONFIG.featured.lead.readTime}
              </span>
            </div>
            <h3 className="in-lead-card__title">
              {CONFIG.featured.lead.title}
            </h3>
            <p className="in-lead-card__excerpt">
              {CONFIG.featured.lead.excerpt}
            </p>
            <span className="in-lead-card__link">
              Read the full breakdown <ArrowIcon />
            </span>
          </a>

          {/* Category filter */}
          <div className="in-filters reveal delay-2" role="tablist">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`in-filter${filter === c ? " in-filter--active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Article grid */}
          <div className="in-grid">
            {visibleArticles.map((a, i) => (
              <a
                href={a.href}
                key={a.title}
                className="in-card reveal"
                style={{ "--delay": `${0.05 + i * 0.06}s` }}
              >
                <span className="in-card__category">{a.category}</span>
                <h3 className="in-card__title">{a.title}</h3>
                <p className="in-card__excerpt">{a.excerpt}</p>
                <div className="in-card__footer">
                  <span className="in-card__date">
                    {a.date} · {a.readTime}
                  </span>
                  <span className="in-card__arrow">
                    <ArrowIcon />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY OUR INSIGHTS */}
      <section className="in-why">
        <div className="container">
          <div className="in-why__header reveal">
            <span className="section-label">{CONFIG.whyInsights.label}</span>
            <h2 className="in-why__heading">{CONFIG.whyInsights.heading}</h2>
            <p className="in-why__sub">{CONFIG.whyInsights.sub}</p>
          </div>

          <div className="in-why__grid">
            {CONFIG.whyInsights.items.map((item, i) => (
              <div
                className="in-why-card reveal"
                key={item.tag}
                style={{ "--delay": `${0.06 + i * 0.07}s` }}
              >
                <span className="in-why-card__bar" aria-hidden="true" />
                <span className="in-why-card__tag">{item.tag}</span>
                <h3 className="in-why-card__title">{item.title}</h3>
                <p className="in-why-card__body">{item.body}</p>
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
  );
}   