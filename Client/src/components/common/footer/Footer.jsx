import { useState, useEffect, useRef } from "react";
import "./Footer.css";


const BRAND = {
  logoImg: "/Securwires primary_logo.webp" , 
  tagline: "We help organisations of every size close the gap between signal and response — faster detection, smarter automation, and full compliance without the complexity.",
  
  socials: [
    {
      id: "linkedin",
      href: "https://www.linkedin.com/company/securwires-technologies-and-services/posts/?feedView=all",
      label: "LinkedIn",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
    },
    {
      id: "x",
      href: "https://x.com/securwires",
      label: "X (Twitter)",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      id: "instagram",
      href: "https://instagram.com/securwires",
      label: "Instagram",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      id: "youtube",
      href: "https://www.youtube.com/channel/UCfV4aoJ9JNzKxr3in1Ekxww",
      label: "YouTube",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
        </svg>
      ),
    },
  ],
};


const COLUMNS = [
  {
    heading: "Cybersecurity Services",
    links: [
      { label: "Cybersecurity Consulting", href: "/services/cyber-strategy-grc" },
      { label: "VAPT Services",            href: "/services/security-testing-vapt" },
      { label: "Managed SOC Services",     href: "/services/incident-response-managed-security" },
      { label: "Incident Response",        href: "/services/incident-response-managed-security" },
      { label: "Cloud Security",           href: "/services/cloud-infrastructure-security" },
      { label: "Application Security",     href: "/services/security-testing-vapt" },
      { label: "Data Privacy Services",    href: "/services/data-privacy-protection" },
    ],
  },
  {
    heading: "Risk and Compliance",
    links: [
      { label: "PSI DSS Consulting",    href: "/compliance/pci-dss" },
      { label: "ISO 27001 Consulting",  href: "/compliance/iso-27001" },
      { label: "GDPR Advisory",         href: "/compliance/privacy" },
      { label: "DPDPA 2023",            href: "/compliance/dpr_framworks" },
      { label: "SOC 2 Implementation",  href: "/cap/incidentResponse" },
      { label: "NIST Framework",        href: "/compliance/bfsi_framworks" },
      { label: "GRC Consulting",        href: "/compliance" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "BFSI Industries",       href: "/industries/BFSI" },
      { label: "Health Care",           href: "/industries/healthcare-pharma" },
      { label: "Fin Tech Industries",   href: "/industries/BFSI" },
      { label: "Retail Industries",     href: "/industries/retail-ecommerce" },
      { label: "Manufacturing",         href: "/industries/manufracturing-automotive" },
      { label: "Telecom Industries",    href: "/industries/telecom" },
      { label: "IT / ITES Industries",  href: "/industries/technology-ites/" },
    ],
  },
  {
    heading: "Insights & Resources",
    links: [
      { label: "Cybersecurity Blog",   href: "/insights/threat-intelligence/" },
      { label: "Threat Intelligence",  href: "/insights/threat-intelligence/" },
      { label: "Case Studies",         href: "/insights/case-studies" },
      { label: "White Papers",         href: "/insights/research" },
      { label: "Security Benchmarks",  href: "/tools" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",             href: "/notyetbuild" },
      { label: "Leadership",           href: "/notyetbuild" },
      { label: "Careers",              href: "/about/careers" },
      { label: "CSR & Sustainability", href: "/about/CSR" },
      { label: "Global Offices",       href: "/about/Global-offices" },
      { label: "Contact Us",           href: "/about/contact-us" },
    ],
  },
];

/* ⚙️ Bottom bar */
const LEGAL = {
  year:    2026,
  company: "SecurWires",

  links: [
    { label: "Disclaimer",     href: "/legal/disclaimer" },
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Terms of Use",   href: "/legal/terms-of-use" },
    { label: "Cookie Policy",  href: "/legal/cookies" },
  ],
};

// function useCounter(target, duration = 1800, active = false) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!active) return;
//     let start = null;
//     const num = parseFloat(target.replace(/[^0-9.]/g, ""));
//     const suffix = target.replace(/[0-9.]/g, "");
//     const step = (ts) => {
//       if (!start) start = ts;
//       const p = Math.min((ts - start) / duration, 1);
//       /* ✨ ease-out curve */
//       const eased = 1 - Math.pow(1 - p, 3);
//       setVal(Math.floor(eased * num) + suffix);
//       if (p < 1) requestAnimationFrame(step);
//       else setVal(target);
//     };
//     requestAnimationFrame(step);
//   }, [active, target, duration]);
//   return val || "0";
// }

// function StatItem({ value, label }) {
//   const ref  = useRef(null);
//   const [on, setOn] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([e]) => { if (e.isIntersecting) { setOn(true); obs.disconnect(); } },
//       { threshold: 0.5 }
//     );
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);
//   const counted = useCounter(value, 1600, on);
//   return (
//     <div className="footer-stat" ref={ref}>
//       <span className="footer-stat__value">{on ? counted : "0"}</span>
//       <span className="footer-stat__label">{label}</span>
//     </div>
//   );
// }

/* ── Main component ──────────────────────────────────────── */
export default function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (footerRef.current) obs.observe(footerRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <footer
      className={`footer${visible ? " footer--visible" : ""}`}
      ref={footerRef}
      aria-label="Site footer"
    >
      {/* ✨ Top gold rule that draws in on scroll */}
      <div className="footer__rule" aria-hidden="true" />

      {/* ── Divider ──────────────────────────────────────── */}
      <div className="footer__divider" aria-hidden="true" />

      {/* ── Main content row ──────────────────────────────── */}
      <div className="footer__body container">

        {/* LEFT — brand panel */}
        <div className="footer-brand">

          {/* footer logo */}
          <img src="/Securwires primary_logo.webp" alt="SecurWires" className="footer-brand__logo-img" />
          <p className="footer-brand__tagline">{BRAND.tagline}</p>

          {/* ✨ Social icons */}
          <div className="footer-socials" role="list" aria-label="Social media links">
            {BRAND.socials.map(s => (
              <a
                key={s.id}
                href={s.href}
                className="footer-social"
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
              >
                {s.icon}
                {/* ✨ Tooltip on hover */}
                <span className="footer-social__tip">{s.label}</span>
              </a>
            ))}
          </div>

          {/* ✨ Mini CTA in brand panel */}
          <a href="/aboutUs/contactUs" className="footer-brand__cta">
            Start a conversation
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        {/* RIGHT — five link columns
            grid-template-columns in CSS must match COLUMNS.length */}
        <nav className="footer-cols" aria-label="Footer navigation">
          {COLUMNS.map((col, ci) => (
            <div
              key={col.heading}
              className="footer-col"
              /* ✨ Stagger each column's reveal */
              style={{ transitionDelay: `${0.08 + ci * 0.06}s` }}
            >
              <h3 className="footer-col__heading">{col.heading}</h3>
              <ul className="footer-col__list">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-col__link">
                      {/* ✨ Gold dash slides in on hover */}
                      <span className="footer-col__link-bar" aria-hidden="true" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

      </div>{/* /footer__body */}
      
      {/* ── Bottom bar ──────────────────────────────────────── */}
      <div className="footer__bottom" aria-label="Legal links">
        <div className="footer__bottom-inner container">
          <p className="footer__copy">
            © {LEGAL.year} {LEGAL.company}. All rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="footer__legal">
              {LEGAL.links.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="footer__legal-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
</footer>
  );
}