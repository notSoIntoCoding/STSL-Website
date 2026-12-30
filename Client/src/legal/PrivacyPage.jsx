import "./LegalPage.css";

const COMPANY = {
  name: "SecurWires Technologies & Services LLP",
  short: "STSL",
  email: "info@securwires.com",
  address:
    "SecurWires Technologies & Services LLP 501, Shivam IT Park,Plot No. A-198, Road No. 16Z, Wagle Estate Thane(west)- 400604, Maharashtra, India",
};

const LAST_UPDATED = "July 2026";

const POLICIES = [
  {
    label: "Privacy Policy",
    title: "SecurWires Privacy Policy",
    // 1. Rewritten structure: Each item now has a 'type' and 'text'
    body: [
      {
        type: "paragraph",
        text: "This website is intended to make it easy and efficient to learn about and interact with SecurWires and its various services such as Security Program Strategy Enterprise Risk and Compliance, Threat and Vulnerability Management, Cyber Security Services and Education and Awareness.\n\nSecurWires is here to support organizations with the skills, resources and security solutions required to enhance the overall security across the organization. SecurWires is an onward thinking entity with focus on Cyber and Information Security. Our highly skilled team of Subject Matter Experts and thought leaders in Information Security helps businesses select the right mix of Security Solutions, Services and Products to execute an Optimal Security Strategy. From Information Security Trainings to Enterprise Architecture and from Information Security Assessments to Cyber Security and Major Initiatives in Governance, Risk and Compliance, we provide a comprehensive suite of services that enables our clienteles to operate more successfully in an increasingly connected World, so we are sensitive to the privacy issues on the Internet and recognize that visitors to this website are concerned about the type of information we collect and how we use it. SecurWires is committed to preserving your privacy when visiting this website, and this policy discusses our practices."
      },
      {
        type: "paragraph",
        text: "This policy covers both: (1) personal information, which is information that can be identified to a particular individual because of a name, number, symbol, mark or other indicator; and (2) non-personal information that does not identify a particular individual.\n\nSecurWires does not collect any personal information about you during your visit to this website unless you provide that information voluntarily by sending an email or by initiating an online transaction, such as a survey, registration or order form.\n\nIf you do voluntarily provide personal information, your email address and the entire contents of your email message and other information you provide are retained. Persons downloading or using SecurWires products and services are asked for certain personal information. We use that information for business development and partnership prospects. We may also use this information to be published on our website which, in the case of individual members, includes names and organizational affiliations."
      },
      {
        type: "paragraph",
        text: "We assume when you provide personal information to us that you agree to its disclosure in connection with SecurWires activities. If you do not wish to have identifying information disclosed, we honor all requests to omit individual or organization names from website listings. If such a request is made, identifying information will not be disclosed by SecurWires unless we are legally required to do so.\n\nIf you do not use this website to request services or information, you may receive them by other means (such as through your membership in a group to which we may send correspondence). Your ability to view or download most information available to the public on this website will not be affected.\n\nIf you provide personal information to SecurWires, our employees who have access to this information are required to follow appropriate procedures in handling and disclosing your information. All personal information about you or your organization that we receive via other channels is physically protected."
      },
      {
        type: "paragraph",
        text: "In addition, SecurWires has implemented procedures to safeguard the integrity of its information technology assets, including but not limited to authentication, monitoring and auditing. These security measures have been integrated into the design, implementation and day-to-day operations of this website as part of our continuing commitment to the security of electronic content as well as the electronic transmission of information.\nWe do not sell or distribute email addresses or other personal information to others for their commercial use.\nWe also collect some information that is not considered to be personal information.When visiting this website the following non-personal information about your visit is automatically collected and stored:\n-The Internet Protocol (IP) address and domain name of your Internet service provider. The IP address is the numerical identifier assigned either to your Internet service provider or directly to your computer. It is used to direct information to your computer over the Internet.\n-The URL (website address) of the website from which you linked to this site;\n-The type of browser and operating system you use when you visit this site;\n-The date and time when you visit this site;\n-The webpage and services you access at this site;\n-The resources that you download from this website."
      },
      {
        type: "subheading",
        text: "Copyrights and Trademarks"
      },
      {
        type: "paragraph",
        text: "This website may contain copyrights and trademarks material from other organization for representation and marketing purpose. This copyrighted and trademark material remains the property of those respective organizations and SecurWires doesn’t claim any authority on same."
      },
      {
        type: "subheading",
        text: "Links to SecurWires Website"
      },
      {
        type: "paragraph",
        text: "We welcome links to the SecurWires website. Although we prefer that you link to our homepage, you may create links to specific pages within our website. Any individual or organization linking to SecurWires website must comply with all applicable laws and with the following conditions:\nUnless SecurWires specifically authorizes you to do so, you may not imply that SecurWires endorses you, your organization, or your products:\n-You may not misrepresent your, or your organizations, relationship with SecurWires\n-You may not present false information about SecurWires\n-You may not link to the SecurWires website if your or your organization's website contains content that could be construed as distasteful, offensive or controversial, or is not appropriate for viewing by all age groups.\n-SecurWires may change content on our site at any time, causing other organizations to have a broken or incorrect link.\n-SecurWires is not responsible for misdirected links from external websites."
      },
      {
        type: "paragraph",
        text: "The information provided in this privacy policy cannot be interpreted as business, legal or other advice, or as warranting fail-proof security for information provided through this website. Information provided on this website is intended to allow the public access to information related to SecurWires. While all attempts are made to provide accurate, current and reliable information, there is possibility of human and/or mechanical error.\n\nTherefore, SecurWires makes no representations or promises as to the accuracy, completeness, currency or suitability of the information provided on this website and denies any express or implied warranty as to such information. This privacy policy is not intended to and does not create any contractual or other legal rights for or on behalf of any party."
      },
      {
        type: "paragraph",
        text: "This privacy policy applies only to SecurWires websites. SecurWires reserves the right to change this privacy policy at any time and will post revisions on this website.\n\nSecurWires refers to SecurWires Technologies and Services LLP, a limited liability partnership company. Please see www.securwires.com/about for a more details.\n\n© 2017 SecurWires Technologies and Services LLP (LLP Identification No. AAK-0871) with effect from July 21, 2017."
      },
    ],
  },
];

/* MAIN COMPONENT */
export default function TermsOfUse() {
  return (
    <div className="lg-page">
      {/* HERO */}
      <section className="lg-hero">
        <div className="lg-hero__glow" aria-hidden="true" />

        <div className="container lg-hero__inner">
          <span className="lg-hero__tag">Legal</span>

          <h1 className="lg-hero__heading">
            Legal &amp; <em className="lg-hero__heading--accent">Policies</em>
          </h1>

          <p className="lg-hero__sub">
            Our commitment to transparency, data protection, and responsible
            operations. This page contains our Disclaimer, Privacy Policy,
            Cookie Policy, and Terms &amp; Conditions.
          </p>

          <div className="lg-hero__rule" aria-hidden="true">
            <span className="lg-hero__rule-dot" />
            <span className="lg-hero__rule-line" />
            <span className="lg-hero__rule-dot" />
          </div>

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
              <a
                href={`mailto:${COMPANY.email}`}
                className="lg-hero__meta-link"
              >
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
          const contentBlocks = Array.isArray(policy.body) ? policy.body : [];

          return (
            <section
              key={pi}
              className={`lg-section${pi < POLICIES.length - 1 ? " lg-section--bordered" : ""}`}
            >
              <span className="section-label">{policy.label}</span>
              <h2 className="lg-section__title">{policy.title}</h2>
              <div className="lg-section__rule" aria-hidden="true" />

              {/* Just the plain body container */}
              <div className="lg-section__body">
                {contentBlocks.map((block, i) => {
                  if (block.type === "subheading") {
                    return (
                      <h3 key={i} className="lg-subheading">
                        {block.text}
                      </h3>
                    );
                  }

                  return (
                    <p key={i} className="lg-para">
                      {block.text}
                    </p>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Bottom contact strip */}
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
