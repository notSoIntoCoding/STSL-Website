import "./LegalPage.css";

const COMPANY = {
  name:    "SecurWires Technologies & Services LLP",
  short:   "STSL",
  email:   "info@securwires.com",
  address: "SecurWires Technologies & Services LLP 501, Shivam IT Park,Plot No. A-198, Road No. 16Z, Wagle Estate Thane(west)- 400604, Maharashtra, India", 
};

const LAST_UPDATED = "July 2026";

const POLICIES = [
  {
    label: "Disclaimer",
    title: " SecurWires Disclaimer",
    body: [
      "The information contained in this website is for general information purposes only. The information is provided by SecurWires and while we endeavour to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is therefore strictly at your own risk.",
      "In no event will we be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.",
      "Through this website you are able to link to other websites which are not under the control of SecurWires. We have no control over the nature, content and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.",
      "Every effort is made to keep the website up and running smoothly. However, SecurWires takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.",
      "SecurWires refers to SecurWires Technologies and Services LLP, a limited liability partnership company. Please see www.securwires.com/about for a more details.",
      "© 2017 SecurWires Technologies and Services LLP (LLP Identification No. AAK-0871) with effect from July 21, 2017."
    ],
  },
];

/* MAIN COMPONENT */
export default function Disclaimer() {
  return (
    <div className="lg-page">

      {/* HERO */}
      <section className="lg-hero">
        <div className="lg-hero__glow" aria-hidden="true" />

        <div className="container lg-hero__inner">
          {/* Tag pill */}
          <span className="lg-hero__tag">Legal</span>

          <h1 className="lg-hero__heading">
            Legal &amp; <em className="lg-hero__heading--accent">Policies</em>
          </h1>

          <p className="lg-hero__sub">
            Our commitment to transparency, data protection, and responsible operations.
            This page contains our Disclaimer, Privacy Policy, Cookie Policy, and Terms &amp; Conditions.
          </p>

          {/* ✨ Decorative rule */}
          <div className="lg-hero__rule" aria-hidden="true">
            <span className="lg-hero__rule-dot" />
            <span className="lg-hero__rule-line" />
            <span className="lg-hero__rule-dot" />
          </div>

          {/* Meta info row */}
          <div className="lg-hero__meta">
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Company</span>
              {COMPANY.name}
            </span>
            <span className="lg-hero__meta-divider" aria-hidden="true" />
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Last updated</span>
              {LAST_UPDATED}
            </span>
            <span className="lg-hero__meta-divider" aria-hidden="true" />
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Contact</span>
              <a href={`mailto:${COMPANY.email}`} className="lg-hero__meta-link">
                {COMPANY.email}
              </a>
            </span>
          </div>
        </div>

        <div className="lg-hero__scrim" aria-hidden="true" />
      </section>

      {/* POLICY SECTIONS */}
      <div className="lg-body container">
        {POLICIES.map((policy, pi) => {
          const paragraphs = Array.isArray(policy.body)
            ? policy.body
            : [policy.body];

          return (
            <section
              key={pi}
              className={`lg-section${pi < POLICIES.length - 1 ? " lg-section--bordered" : ""}`}
            >
              {/* ✨ Overline label */}
              <span className="section-label">{policy.label}</span>

              {/* Large section title */}
              <h2 className="lg-section__title">{policy.title}</h2>

              {/* ✨ Gold rule below title */}
              <div className="lg-section__rule" aria-hidden="true" />

              {/* Body — one <p> per array item */}
              <div className="lg-section__body">
                {paragraphs.map((para, i) => (
                  <p key={i} className="lg-para">{para}</p>
                ))}
              </div>
            </section>
          );
        })}

        {/* ✨ Bottom contact strip */}
        <div className="lg-contact">
          <div className="lg-contact__text">
            <p className="lg-contact__heading">Questions about our policies?</p>
            <p className="lg-contact__sub">
              Contact our legal team at{" "}
              <a href={`mailto:${COMPANY.email}`} className="lg-contact__link">
                {COMPANY.email}
              </a>
            </p>
          </div>
          <p className="lg-contact__address">{COMPANY.address}</p>
        </div>
      </div>

    </div>
  );
}