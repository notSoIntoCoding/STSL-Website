import { useState, useEffect } from "react";
import "./TopBar.css";

const BRAND = {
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
      label: "X",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      id: "instagram",
      href: "https://instagram.com/securwirestech",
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
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
        </svg>
      ),
    }
  ]
}

export default function TopBar() {
  const [visible, setVisible] = useState(true);

  // 💡 ADJUST THIS NUMBER: The top bar will disappear after scrolling this many pixels
  const SCROLL_THRESHOLD = 50; 

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`top-bar ${!visible ? "top-bar--hidden" : ""}`}>
      <div className="top-bar-inner">
        
        {/* Left Side: Contact details matching your styling */}
        <div className="top-bar__contact">
          <a href="tel:+91-93213-85334 " className="top-bar__link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span>+91-93213-85334 </span>
          </a>
          
          <span className="top-bar__separator">|</span>
          
          <a href="tel:+91-98190-08875" className="top-bar__link">
            <span>+91-98190-08875</span>
          </a>
        </div>

        {/* Right Side: Reserved empty slot for your future content */}
        <div className="top-bar__future-content">
        {/* ✨ Social icons */}
          <div className="top-bar-socials" role="list" aria-label="Social media links">
            {BRAND.socials.map(s => (
              <a
                key={s.id}
                href={s.href}
                className="top-bar-social"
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
        </div>
      </div>
    </div>
  );
}