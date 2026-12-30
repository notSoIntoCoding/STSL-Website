import { useState, useEffect, useRef } from "react";
import "./MarqueeGallery.css";

const CONFIG = {
  /* Scroll speed in px/second */
  SPEED:          42,
  /* Card height in px — width follows aspect-ratio in CSS */
  CARD_HEIGHT:    180,
  /* Gap between cards in px */
  GAP:            12,
  /* Pause scroll on hover */
  PAUSE_ON_HOVER: true,
};

const CATEGORIES = [
  {
    id: "payment", label: "Payment Service Providers", symbol: "◈",
    logos: [
      { src: null, label: "Visa",         accent: "#c5a059" },
      { src: null, label: "Mastercard",   accent: "#002d5b" },
      { src: null, label: "PayU",         accent: "#c5a059" },
      { src: null, label: "Razorpay",     accent: "#002d5b" },
      { src: null, label: "Stripe",       accent: "#c5a059" }, 
      { src: null, label: "PayPal",       accent: "#002d5b" },
      { src: null, label: "Adyen",        accent: "#c5a059" },
      { src: null, label: "Worldpay",     accent: "#002d5b" },
      { src: null, label: "CCAvenue",     accent: "#c5a059" },
      { src: null, label: "Paytm",        accent: "#002d5b" },
    ],
  },
  {
    id: "travel", label: "IATA Travel & Aviation", symbol: "⊕",
    logos: [
      { src: null, label: "IndiGo",       accent: "#002d5b" },
      { src: null, label: "Air India",    accent: "#c5a059" },
      { src: null, label: "MakeMyTrip",   accent: "#002d5b" },
      { src: null, label: "Cleartrip",    accent: "#c5a059" },
      { src: null, label: "Yatra",        accent: "#002d5b" },
      { src: null, label: "GoAir",        accent: "#c5a059" },
      { src: null, label: "SpiceJet",     accent: "#002d5b" },
      { src: null, label: "EaseMyTrip",   accent: "#c5a059" },
    ],
  },
  {
    id: "banking", label: "Financial Services & Banking", symbol: "✦",
    logos: [
      { src: null, label: "HDFC Bank",    accent: "#002d5b" },
      { src: null, label: "ICICI Bank",   accent: "#c5a059" },
      { src: null, label: "Axis Bank",    accent: "#002d5b" },
      { src: null, label: "Kotak",        accent: "#c5a059" },
      { src: null, label: "SBI",          accent: "#002d5b" },
      { src: null, label: "Bajaj Fin",    accent: "#c5a059" },
      { src: null, label: "IDFC First",   accent: "#002d5b" },
      { src: null, label: "Yes Bank",     accent: "#c5a059" },
      { src: null, label: "IndusInd",     accent: "#002d5b" },
    ],
  },
  {
    id: "healthcare", label: "Healthcare & Lifesciences", symbol: "◉",
    logos: [
      { src: null, label: "Apollo",       accent: "#c5a059" },
      { src: null, label: "Fortis",       accent: "#002d5b" },
      { src: null, label: "Manipal",      accent: "#c5a059" },
      { src: null, label: "Max Health",   accent: "#002d5b" },
      { src: null, label: "Cipla",        accent: "#c5a059" },
      { src: null, label: "Sun Pharma",   accent: "#002d5b" },
      { src: null, label: "Dr Reddy",     accent: "#c5a059" },
      { src: null, label: "Aster DM",     accent: "#002d5b" },
    ],
  },
  {
    id: "manufacturing", label: "Industrial & Manufacturing", symbol: "◎",
    logos: [
      { src: null, label: "Tata Steel",   accent: "#002d5b" },
      { src: null, label: "L&T",          accent: "#c5a059" },
      { src: null, label: "Mahindra",     accent: "#002d5b" },
      { src: null, label: "Siemens IN",   accent: "#c5a059" },
      { src: null, label: "ABB India",    accent: "#002d5b" },
      { src: null, label: "Bosch IN",     accent: "#c5a059" },
      { src: null, label: "Havells",      accent: "#002d5b" },
      { src: null, label: "Thermax",      accent: "#c5a059" },
    ],
  },
  {
    id: "logistics", label: "Logistics & Mobility", symbol: "∿",
    logos: [
      { src: null, label: "Blue Dart",    accent: "#c5a059" },
      { src: null, label: "Delhivery",    accent: "#002d5b" },
      { src: null, label: "Ecom Express", accent: "#c5a059" },
      { src: null, label: "Rivigo",       accent: "#002d5b" },
      { src: null, label: "Porter",       accent: "#c5a059" },
      { src: null, label: "Shadowfax",    accent: "#002d5b" },
      { src: null, label: "Shiprocket",   accent: "#c5a059" },
    ],
  },

];

/* ── Pad to min 6 for seamless rAF loop ─────────────────── */
const pad = (arr) => {
  if (arr.length >= 6) return arr;
  const out = [...arr];
  while (out.length < 6) out.push(...arr);
  return out;
};

/* ── Single marquee row (rAF, framerate-independent) ─────── */
function MarqueeRow({ items, speed, cardHeight, gap, pauseOnHover, animKey }) {
  const trackRef  = useRef(null);
  const rafRef    = useRef(null);
  const posRef    = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    posRef.current = 0;
    let last = null;

    const getSetW = () => track.scrollWidth / 2;

    const tick = (ts) => {
      if (!last) last = ts;
      const dt  = (ts - last) / 1000;
      last = ts;
      if (!pausedRef.current) {
        posRef.current -= speed * dt;
        /* ✨ Seamless reset when first set scrolls off */
        if (Math.abs(posRef.current) >= getSetW()) posRef.current = 0;
        track.style.transform = `translateX(${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, animKey]);

  /* Duplicate for seamless loop */
  const all = [...items, ...items];

  return (
    <div
      className="mq-row"
      style={{ "--card-h": `${cardHeight}px`, "--card-gap": `${gap}px` }}
      onMouseEnter={() => { if (pauseOnHover) pausedRef.current = true;  }}
      onMouseLeave={() => { if (pauseOnHover) pausedRef.current = false; }}
    >
      <div className="mq-track" ref={trackRef}>
        {all.map((item, i) => (
          <div key={i} className="mq-card" style={{ "--card-accent": item.accent }}>
            {item.src
              ? <img src={item.src} alt={item.label} className="mq-card__img" />
              : <div className="mq-card__placeholder" />
            }
            {/* ✨ Hover label */}
            <div className="mq-card__overlay">
              <span className="mq-card__label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main component ──────────────────────────────────────── */
export default function MarqueeGallery() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const sectionRef = useRef(null);
  const tabBarRef  = useRef(null);

  /* Scroll reveal  */
// 1. Reveal animation
useEffect(() => {
  const obs = new IntersectionObserver(
    entries =>
      entries.forEach(e =>
        e.isIntersecting &&
        e.target.classList.add("visible")
      ),
    { threshold: 0.08 }
  );

  sectionRef.current
    ?.querySelectorAll(".reveal")
    .forEach(el => obs.observe(el));

  return () => obs.disconnect();
}, []);

// 2. Active tab scrolling
useEffect(() => {
  const tabBar = tabBarRef.current;
  const activeBtn = tabBar?.querySelector(
    ".mq-tab--active"
  );

  if (!tabBar || !activeBtn) return;

  tabBar.scrollTo({
    left:
      activeBtn.offsetLeft -
      (tabBar.clientWidth - activeBtn.offsetWidth) / 2,
    behavior: "smooth",
  });
}, [activeId]);

  const active = CATEGORIES.find(c => c.id === activeId);

  return (
    <section className="mq-section" ref={sectionRef} id="industries">

      {/* ── Section heading — inside container ──────────────── */}
      <div className="container">
        <div className="mq-header reveal">
          <span className="section-label">Industries</span>
          <h2 className="mq-heading">
            Industries we serve with Cybersecurity, Data Protection and Compliance<em></em>
          </h2>
        </div>
      </div>

      <div className="mq-tabbar-wrap reveal delay-1">

        {/* ✨ Scrollable inner so tabs never wrap to a second row */}
        <div
          className="mq-tabbar"
          ref={tabBarRef}
          role="tablist"
          aria-label="Industry categories"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={cat.id === activeId}
              aria-controls="mq-gallery"
              className={`mq-tab${cat.id === activeId ? " mq-tab--active" : ""}`}
              onClick={() => setActiveId(cat.id)}
            >
              {/* ✨ Symbol icon left of label */}
              <span className="mq-tab__sym" aria-hidden="true">{cat.symbol}</span>
              <span className="mq-tab__lbl">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* ✨ Long gold/border rule below the inactive tabs — the "bar" */}
        <div className="mq-tabbar__rule" aria-hidden="true" />
      </div>

      <div
        id="mq-gallery"
        className="mq-gallery reveal delay-2"
        role="tabpanel"
        aria-label={active.label}
        key={activeId}          /* ⚠️ key forces re-mount = fade-in on switch */
      >
        <MarqueeRow
          items={pad(active.logos)}
          speed={CONFIG.SPEED}
          cardHeight={CONFIG.CARD_HEIGHT}
          gap={CONFIG.GAP}
          pauseOnHover={CONFIG.PAUSE_ON_HOVER}
          animKey={activeId}
        />
      </div>

      {/* ✨ Edge fades */}
      <div className="mq-fade mq-fade--left"  aria-hidden="true" />
      <div className="mq-fade mq-fade--right" aria-hidden="true" />

    </section>
  );
}