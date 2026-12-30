  import { useEffect, useRef } from "react";
import "./Verticals.css";

const SECTION = {
  label: "Cybersecurity and Risk solution areas",
  heading: " Integrated Cybersecurity and Risk solutions for complex digital environments",
};

const VERTICALS = [
  {
    title: "Cyber Risk & Resilience",
    description:
      "Strengthen your cybersecurity posture through threat modeling, security maturity assessments, incident response readiness, and business continuity planning that protect critical systems, data, revenue, and reputation. ",
    // iconPath: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    symbol: "",
    gradientAngle: "135deg",
  },
  {
    title: "AI & Emerging Technology Security",
    description:
      "Secure AI models, agentic workflows, post-quantum cryptography, and smart contract architectures with security controls designed for emerging technology risks. ",
    // iconPath: "M12 20v2 M12 2v2 M17 20v2 M17 2v2 M2 12h2 M2 17h2 M2 7h2 M20 12h2 M20 17h2 M20 7h2 M7 20v2 M7 2v2 M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2 M9 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1",
    symbol: "",
    gradientAngle: "135deg",
  },
  {
    title: "Data Privacy & Protection",
    description:
      "Implement India's DPDPA 2023, GDPR, and HIPAA privacy requirements through data privacy programs, assessments, and governance controls that protect customer PII and PHI. ",
    // iconPath: "M14 18a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1z M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5 M20 17v-2a2 2 0 1 0-4 0v2",
    symbol: "",
    gradientAngle: "135deg",
  },
  {
    title: "Cloud & Infrastructure Security",
    description:
      "Stop cloud misconfigurations and data leaks before they happen. We deliver continuous CIS benchmark hardening, DevSecOps integration, and API vulnerability assessments across your entire stack.",
    // iconPath: "M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607 M7 11v4h4 M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15",
    symbol: "",
    gradientAngle: "135deg",
  },
  {
    title: "Governance, Risk and Compliance",
    description:
      "Streamline enterprise audits with automated evidence collection, standardized risk mapping, and seamless compliance execution across PCI DSS 4.0, ISO 27001, and SOC 2.",
    // iconPath: "M10 18v-7 M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z M14 18v-7 M18 18v-7 M3 22h18 M6 18v-7",
    symbol: "",
    gradientAngle: "135deg",
  },
  {
    title: "Security Testing & Incident Response",
    description:
      "Identify and fix exploit vectors before cybercriminals find them. Our certified ethical hackers perform deep-dive VAPT, red teaming, and rapid digital forensics to neutralize active threats.",
    // iconPath: "M12 20v-9 M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z M14.12 3.88 16 2 M21 21a4 4 0 0 0-3.81-4 M21 5a4 4 0 0 1-3.55 3.97 M22 13h-4 M3 21a4 4 0 0 1 3.81-4 M3 5a4 4 0 0 0 3.55 3.97 M6 13H2 m8-11 1.88 1.88 M9 7.13V6a3 3 0 1 1 6 0v1.13",
    symbol: "",
    gradientAngle: "135deg",
  },
];

export default function Verticals() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.12 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="verticals custom_padding__sections" ref={sectionRef}>
      <div className="container">
        {/* ── Header row ──────────────────────────────────────── */}
        <div className="vert-header reveal">
          <div className="vert-header__left">
            <span className="section-label">{SECTION.label}</span>
            <h2 className="vert-heading">{SECTION.heading}</h2>
          </div>
          <a href="/aboutUs/contactUs" className="vert-header__link">
            Get in touch
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <div className="vert-grid">
          {VERTICALS.map((v, i) => (
            <article
              key={v.title}
              className={`vert-card reveal delay-${(i % 4) + 1}`}
            >
              {/* ── Media Header Area ─────────────────────────── */}
              <div className="vert-card__media">
                {v.imageSrc ? (
                  <img
                    src={v.imageSrc}
                    alt={v.title}
                    className="vert-card__img"
                  />
                ) : (
                  <div
                    className="vert-card__placeholder"
                    style={{
                      "--card-angle": v.gradientAngle,
                      "--card-opacity": "0.15",
                    }}
                  />
                )}
                <div className="vert-card__overlay" />

                <span className="vert-card__sym" aria-hidden="true">
                  {v.symbol}
                </span>

                {/* Right Aspect: Matching editorial card number */}
                <span className="vert-card__num">0{i + 1}</span>
              </div>

              {/* ── Card Body ─────────────────────────────────── */}
              <div className="vert-card__body">
                <h3 className="vert-card__title">{v.title}</h3>
                <p className="vert-card__desc">{v.description}</p>

                <a href="/aboutUs/contactUs" className="vert-card__link">
                  Learn more
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
