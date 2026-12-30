import { useState, useEffect, useRef } from "react";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services", 
    dropdown: [
      { label: "Cyber Strategy & GRC Engineering",      href: "/services/cyber-strategy-grc" },
      { label: "Security Testing & VAPT",               href: "/services/security-testing-vapt" },
      { label: "Cloud & Infrastructure Hardening",      href: "/services/cloud-infrastructure-security" },
      { label: "Data Privacy & Protection",             href: "/services/data-privacy-protection" },
      { label: "Incident Response & Managed SOC",       href: "/services/incident-response-managed-security" },
      { label: "Specialized & Emerging Tech Security",  href: "/services/emerging-technology-security" },
    ], 
  },
  {
    label: "Compliance ", 
    dropdown: [
      { label: "PCI DSS",                          href: "/compliance/pci-dss" },
      { label: "ISO 27001 & Information Security", href: "/compliance/iso-27001" },
      { label: "SOC 1 / SOC 2 / SOC 3",            href: "/compliance/soc" },
      { label: "Privacy Regulations",              href: "/compliance/privacy" },
      { label: "Regulatory & Sector Audits",       href: "/compliance/regulatory-audits" },
    ],
  },
  {
    label: "Industries", 
    dropdown: [
      { label: "BFSI",                       href: "/industries/BFSI" },
      { label: "Technology & IT/ITES",       href: "/industries/technology-ites" },
      { label: "Aviation & Transportation",  href: "/industries/aviation-transportation" },
      { label: "Telecom",                    href: "/industries/telecom" },
      { label: "Retail & eCommerce",         href: "/industries/retail-ecommerce" },
      { label: "Healthcare & Pharma",        href: "/industries/healthcare-pharma" },
      { label: "Manufacturing & Automotive", href: "/industries/manufracturing-automotive" },
      { label: "Oil & Gas",                  href: "/industries/oil-gas" },
      { label: "Higher Education & Research",href: "/industries/higher-education-research" },
    ],  
  },
  {
    label: "Why SecurWires",
    dropdown: [
      { label: "Cybersecurity & Risk Value Proposition",            href: "/whySecurWires/value-proposition" },
      { label: "Our Cybersecurity & Compliance Approach ",          href: "/whySecurWires/our-approach" },
      // { label: "Emerging Technology Risk Driven",                   href: "/whySecurWires/emerging-technology" },
      { label: "Industry Cybersecurity Focus & Business Impact",    href: "/whySecurWires/focus-impact" },
      { label: "Cybersecurity Credentials, Memberships & Standards",href: "/whySecurWires/key-endorsements" },
      { label: "Global Cybersecurity Capability & Delivery",        href: "/whySecurWires/global-capabilities" },
    ],
  },
  {
    label: "Insights ", 
    dropdown: [
      { label: "Threat Intelligence",            href: "/insights/threat-intelligence" },
      { label: "Cyber Risk Tools & Calculators", href: "/insights/tools" },
      { label: "Research & White Papers",        href: "/insights/research" },
      { label: "Case Studies",                   href: "/insights/case-studies" },
      { label: "Compliance and Risk Insights",   href: "/insights/compliance-risk" },
      { label: "Media & Press",                  href: "/insights/media" },
    ],
  },
  {
    label: "About", 
    dropdown: [
      { label: "Our Leadership",              href: "/about/our-leadership" }, 
      { label: "Our People",                  href: "/about/our-people" },
      { label: "Careers",                     href: "/about/careers" },
      { label: "Our Purpose & Values",        href: "/about/purpose&value" },
      { label: "SecurWires Foundation (CSR)", href: "/about/CSR" },
      { label: "Analyst Relations",           href: "/about/analyst-relation" },
      { label: "Annual Reports",              href: "/about/annual-reports" },
      { label: "Global Offices",              href: "/about/global-offices" },
    ], 
  },
];

const CTA = { label: "Talk to an Expert", href: "/about/contact-us" };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDD, setActiveDD] = useState(null);
  const [mobileActiveLink, setMobileActiveLink] = useState(null); 
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : ""
  );
  const closeTimer = useRef(null);

  useEffect(() => {
    const handlePathUpdate = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePathUpdate);
    window.addEventListener("hashchange", handlePathUpdate);
    
    const interval = setInterval(handlePathUpdate, 400);

    return () => {
      window.removeEventListener("popstate", handlePathUpdate);
      window.removeEventListener("hashchange", handlePathUpdate);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const openDD = (label) => {
    clearTimeout(closeTimer.current);
    setActiveDD(label);
  };
  const startClose = () => {
    closeTimer.current = setTimeout(() => setActiveDD(null), 150);
  };

  const handleMobileLinkClick = (e, link) => {
    if (link.dropdown) {
      e.preventDefault(); 
      setMobileActiveLink(mobileActiveLink === link.label ? null : link.label);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`} role="navigation" aria-label="Main navigation">
      <div className="nav-inner">
        {/* Logo */}
        <a href="/" className="nav-logo" aria-label="Home">
          <img src="/Securwires primary_logo.webp" alt="Securwires Logo" className="nav-logo__img" />
        </a>

        {/* Desktop Links Container */}
        <ul className="nav-links" role="list">
          {NAV_LINKS.map((link) => {
            const isHome = link.label === "Home" || link.href === "/";
            const isDirectActive = isHome 
              ? currentPath === "/" 
              : link.href && link.href !== "/notyetbuild" && currentPath.startsWith(link.href);

            const isChildActive = link.dropdown?.some(
              (child) => child.href && child.href !== "/notyetbuild" && currentPath === child.href
            );

            const isTabActive = isDirectActive || isChildActive;

            return (
              <li
                key={link.label}
                className={`nav-item ${activeDD === link.label ? "nav-item--active" : ""}`}
                onMouseEnter={() => link.dropdown && openDD(link.label)}
                onMouseLeave={() => link.dropdown && startClose()}
              >
                <a
                  href={link.href || "#"}
                  className={`nav-link${isTabActive ? " nav-link--active" : ""}`}
                  aria-haspopup={!!link.dropdown}
                  aria-expanded={activeDD === link.label}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg className="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </a>

                {/* Static Full-Width Dropdown Panel */}
                {link.dropdown && (
                  <div className="nav-dropdown" role="menu" onMouseEnter={() => openDD(link.label)} onMouseLeave={startClose}>
                    <div className="nav-dropdown-grid">
                      {link.dropdown.map((item) => (
                        <a key={item.label} href={item.href} className="nav-dd-item" role="menuitem" onClick={() => setActiveDD(null)}>
                          <span className="nav-dd-item__label">{item.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="nav-actions">
          <a href={CTA.href} className="nav-cta">
            {CTA.label}
          </a>

          <button className={`nav-burger${menuOpen ? " nav-burger--open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile${menuOpen ? " nav-mobile--open" : ""}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map((link) => {
          const isDropdownOpen = mobileActiveLink === link.label;
          return (
            <div key={link.label} className="nav-mobile__group">
              <a
                href={link.href || "#"}
                className="nav-mobile__link"
                onClick={(e) => handleMobileLinkClick(e, link)}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                {link.label}
                {link.dropdown && (
                  <svg
                    style={{ transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform var(--t-fast)" }}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </a>

              {link.dropdown && (
                <div
                  className="nav-mobile__sub"
                  style={{
                    maxHeight: isDropdownOpen ? `${link.dropdown.length * 45}px` : "0px",
                    overflow: "hidden",
                    transition: "max-height var(--t-med) ease-in-out",
                    background: "rgba(0, 0, 0, 0.15)",
                  }}
                >
                  {link.dropdown.map((item) => (
                    <a key={item.label} href={item.href} className="nav-mobile__sub-link" onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <a href={CTA.href} className="nav-mobile__cta" onClick={() => setMenuOpen(false)}>
          {CTA.label}
        </a>
      </div>
    </nav>
  );
}