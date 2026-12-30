import { useEffect, useRef } from "react";
import "./Values.css";

const SECTION = {
  label:    "Cybersecurity Capabilities & security services",
  heading:  "End-to-End Cybersecurity Across the Security & Risk Lifecycle",
  subtext:  "From cybersecurity advisory and risk assessment to security testing, compliance, and ongoing assurance, SecurWires helps organizations identify, manage, and reduce cyber risk across the security lifecycle.",
  cta:      { label: "Learn More", href: "#learnMore" },
};

const VALUES = [
  {
    id: "01",
    number: "01",
    title: "Strategy & Architecture Consulting",
    body: "Align technical controls with business growth through expert security architecture blueprints, privacy-by-design frameworks, and virtual CISO advisory.",
    accentHue: "0, 45, 91",    /* navy blue */
  },
  {
    id: "02",
    number: "02",
    title: "Enterprise Risk Management",
    body: "Quantify, prioritize, and mitigate cyber risk across cloud infrastructure, third-party supply chains, and business-critical applications, aligned to your organization's risk appetite.",
    accentHue: "197, 160, 89", /* gold */
  },
  {
    id: "03",
    number: "03",
    title: "Technology Consulting",
    body: "Embed security into your code lifecycle. We optimize cloud environments, audit microservices, and secure emerging tech implementations without slowing development cycles.",
    accentHue: "0, 45, 91",
  },
  {
    id: "04",
    number: "04",
    title: "Regulatory & Standards Implementation",
    body: "Accelerate certification timelines with accredited QSA audits and compliance implementations covering PCI-DSS v4.0, ISO/IEC 27001, SOC 1/2/3, NIST, RBI SAR, and IRDAI mandates.",
    accentHue: "197, 160, 89",  
    // wide: true;
  },
  {
    id: "05",
    number: "05",
    title: "Security Maturity and Bechmarking",
    body: "Benchmark your current defenses against international standards, evaluate SOC maturity, and receive a clear step-by-step roadmap to achieve target security baselines.",
    accentHue: "0, 45, 91",
  },
  {
    id: "06",
    number: "06",
    title: "Professional & Specialist Services",
    body: "Augment your internal teams with seasoned QSA auditors, CISSP/CISA engineers, GRC specialists, penetration testers, and digital forensic investigators.",
    accentHue: "197, 160, 89",
  },
  
];

export default function Values() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);   
        }
      }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* subtle mouse tracking */
  useEffect(() => {
    const card = sectionRef.current?.querySelector(".val-card--wide");
    if (!card) return;

    const onMove = (e) => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);  
      const dy    = (e.clientY - cy) / (rect.height / 2);
      /* max 4° tilt — enough to feel alive, not distracting */
      card.style.transform = `perspective(900px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg)`;
    };
    const onLeave = () => { card.style.transform = ""; };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const wideCard   = VALUES.find((v) => v.wide);
  const smallCards = VALUES.filter((v) => !v.wide);

  return (
    <section className="values custom_padding__sections" ref={sectionRef} id="values">
      <div className="container">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="val-header reveal">
          <span className="section-label">{SECTION.label}</span>

          <div className="val-header__row">
            <h2 className="val-heading" ref={headingRef}>
              End-to-end Security excellence <em>throughout the lifecycle</em>
            </h2>
            <div className="val-header__right">
              <p className="val-subtext">{SECTION.subtext}</p>
              <a href={SECTION.cta.href} className="val-cta">
                {SECTION.cta.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ── Wide card (card 01) ──────────────────────────────── */}
        {wideCard && (
          <div className="val-card val-card--wide reveal delay-1"
               style={{ "--accent": wideCard.accentHue }}>

            <div className="val-card__glass" />

            <div className="val-card__glow" />

            <div className="val-card__inner">
              <span className="val-card__num">{wideCard.number}</span>
              <div className="val-card__content">
                <h3 className="val-card__title">{wideCard.title}</h3>
                <p  className="val-card__body">{wideCard.body}</p>
              </div>
              <span className="val-card__watermark" aria-hidden="true">
                {wideCard.number}
              </span>
            </div>

            <div className="val-card__border-anim" aria-hidden="true" />
          </div>
        )}

        {/* ── 3-col small cards ───────────────────────────────── */}
        <div className="val-grid">
          {smallCards.map((v, i) => (
            <div
              key={v.id}
              className={`val-card val-card--small reveal delay-${i + 2}`}
              style={{ "--accent": v.accentHue }}
            >
              <div className="val-card__glass" />
              <div className="val-card__glow" />

              <div className="val-card__inner">
                <span className="val-card__num">{v.number}</span>
                <h3  className="val-card__title">{v.title}</h3>
                <p   className="val-card__body">{v.body}</p>
                <span className="val-card__watermark" aria-hidden="true">
                  {v.number}
                </span>
              </div>

              <div className="val-card__border-anim" aria-hidden="true" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}