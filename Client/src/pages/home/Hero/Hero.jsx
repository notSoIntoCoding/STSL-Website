import { useEffect, useRef, useState } from "react";
import "./Hero.css";

const HERO = {
  badge: "SecurWires technologies and services llp",
  titleStatic: "Where Digital Transformation meets",
  dynamicWords: ["CYBER SECURITY.", "DATA SECURITY.", "GOVERNANCE."],
  subtitle: "SecurWires is your trusted partner for accredited PCI DSS auditing, global regulatory compliance (ISO, SOC 2, DPDPA), and proactive threat defense. We simplify complex compliance frameworks, eliminate infrastructure vulnerabilities, and empower your business to innovate securely.",
  primaryCta:   { label: "Request a security assessment", href: "/about/contact-us" },
  secondaryCta: { label: "Talk to a security expert", href: "/"  },
};
// href: "https://wa.me/+919819008875" ----> goes at secondaryCta
const MEDIA = {  
  videoSrc: "/bg.mp4",        
  imageSrc: null,   
  videoPoster: null,
};

export default function Hero() {
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  
  // 1. Manage current word index
  const [wordIndex, setWordIndex] = useState(0);
  // 2. State to handle a quick fade out/in effect during swaps
  const [, setIsFading] = useState(false);

  useEffect(() => {
    const lines = titleRef.current?.querySelectorAll(".hero-title__line");
    lines?.forEach((el, i) => {
      setTimeout(() => el.classList.add("hero-title__line--in"), 200 + i * 160);
    });
  }, []);

  /* Swapping words every 1.5 second */
  useEffect(() => {
    const wordInterval = setInterval(() => {
      // Step A: Trigger Fade Out slightly before changing text
      setIsFading(true);
      
      setTimeout(() => {
        // Step B: Swap Word string
        setWordIndex((prevIndex) => (prevIndex + 1) % HERO.dynamicWords.length);
        // Step C: Trigger Fade Back In
        setIsFading(false);
      }, 1500); // 150ms hidden transition gap

    }, 1500);

    return () => clearInterval(wordInterval);
  }, []);

  /* Scroll-reveal for badge, subtitle, CTAs */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".hero .reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="hero" aria-label="Hero section">
      <div className="hero__bg">
        {MEDIA.videoSrc ? (
          <video
            ref={videoRef}
            className="hero__media"
            src={MEDIA.videoSrc}
            poster={MEDIA.videoPoster || undefined}
            autoPlay
            muted          
            loop
            playsInline    
            preload="auto"
          />
        ) : MEDIA.imageSrc ? (
          <img
            className="hero__media"
            src={MEDIA.imageSrc}
            alt=""          
            aria-hidden="true"
          />
        ) : (
          <div className="hero__gradient" aria-hidden="true" />
        )}

        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__fade-bottom" aria-hidden="true" />
      </div>

      <div className="hero__content container">
        {/* Badge */}
        <div className="hero-badge reveal">
          <span className="hero-badge__dot" aria-hidden="true" />
          {HERO.badge}
        </div>

{/* Title — Structured for explicit 3-line breakdown */}
<h1 className="hero-title inline-ticker-title" ref={titleRef}>
  {/* Line 1 */}
  <span className="hero-title__line">Where Digital</span>
  
  {/* Line 2 */}
  <span className="hero-title__line">Transformation</span>
  
  {/* Line 3: "meets" and the dynamic ticker are bound together */}
  <span className="hero-title__line meets-inline-line">
    <span className="static-meets">meets</span>
    <span className="dynamic-container">
      {HERO.dynamicWords.map((word, index) => (
        <span
          key={word}
          className={`dynamic-word-inline hero-title__line--accent ${
            index === wordIndex ? "active" : ""
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  </span>
</h1>

        <p className="hero-subtitle reveal delay-2">{HERO.subtitle}</p>

        {/* CTAs */}
        <div className="hero-ctas reveal delay-3">
          <a href={HERO.primaryCta.href}   className="hero-btn hero-btn--primary">
            {HERO.primaryCta.label}
          </a>
          <a href={HERO.secondaryCta.href} className="hero-btn hero-btn--ghost">
            {HERO.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}