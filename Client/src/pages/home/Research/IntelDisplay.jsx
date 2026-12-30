import { useEffect, useRef, useState, useCallback } from "react";
import "./IntelDisplay.css";

const SECTION = {
  label:   "Research and Intelligence ",
  heading: "Cybersecurity Intelligence, Research & Advisory",

  interval: 6000,
};

const PILLARS = [
  {
    id:    "threat",
    tab:   "Threat Intelligence & Forensics",
    title: "Proactive adversarial Threat intelligence & rapid response ",
    sub:   "Uncover active external threats before they impact operations. We track global threat actor TTPs, scan attack surfaces, and provide real-time incident remediation.",
    tags:  ["APT Tracking", "Dark Web", "IOC Feeds", "Attack Surface"],
    bg:    "network",
  },
  {
    id:    "research",
    tab:   "Strategic Research & White Papers ",
    title: "Executive Security Intelligence & Sector Research ",
    sub:   "Actionable cybersecurity research, geopolitical risk analysis, and regulatory breakdowns custom-crafted for CISOs, executive boards, and risk leadership committees.",
    tags:  ["Geopolitical Risk", "Sector Intel", "Executive Briefs", "Trend Analysis"],
    bg:    "documents",
  },
  {
    id:    "compliance",
    tab:   "Compliance & Insights Governance ",
    title: "Compliance & Governance Insights",
    sub:   "Navigate DORA, NIS2, ISO 27001, SOC 2, and emerging AI regulation with structured frameworks and automated evidence collection.",
    tags:  ["DORA", "NIS2", "ISO 27001", "AI Regulation"],
    bg:    "grid",
  },
  {
    id:    "maturity",
    tab:   "Interactive Benchmarking & Tools ",
    title: "Interactive Benchmarks & Maturity Tools",
    sub:   "Know where you stand in minutes. Leverage our interactive calculators (PCI Scope Advisor, DPDPA Readiness Calculator) to evaluate your baseline and define your security path.",
    tags:  ["Maturity Model", "Peer Benchmarks", "Gap Analysis", "Roadmapping"],
    bg:    "radar",
  },
];

/* ── Typewriter hook ────────────────────────────────────── */
function useTypewriter(text, speed = 18, trigger = 0) {
  const [displayed, setDisplayed] = useState("");
  const rafRef = useRef(null);

  useEffect(() => {
    // setDisplayed("");
    let i = 0;
    const type = () => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        i++;
        rafRef.current = setTimeout(type, speed);
      }
    };

    const init = setTimeout(type, 220);
    return () => { clearTimeout(init); clearTimeout(rafRef.current); };
  }, [text, speed, trigger]);

  return displayed;
}

function renderNetwork(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const NODE_COUNT = 28;

  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    r: 2 + Math.random() * 3,
    threat: Math.random() < 0.2,
  }));

  let raf;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    /* Move nodes */
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });
    /* Draw edges between nearby nodes */
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          /* ⚙️ Edge opacity — increase alpha for more visible network */
          ctx.strokeStyle = `rgba(197,160,89,${0.06 * (1 - dist/140)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    /* Draw nodes */
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      /* ⚙️ Node fill opacity — threat nodes slightly brighter */
      ctx.fillStyle = n.threat
        ? `rgba(220,80,80,0.09)`
        : `rgba(197,160,89,0.08)`;
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  };
  draw();
  return () => cancelAnimationFrame(raf);
}

function renderDocuments(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  let t = 0;

  /* Static document rectangles */
  const docs = Array.from({ length: 5 }, (_, i) => ({
    x: 80 + i * (W / 5.5),
    y: H * 0.2 + Math.sin(i * 1.3) * H * 0.15,
    w: 60 + Math.random() * 40, h: 80 + Math.random() * 60,
    phase: i * 0.8,
  }));

  /* Chart data points */
  const chartPts = Array.from({ length: 12 }, (_, i) => ({
    x: W * 0.1 + i * (W * 0.07),
    y: H * 0.7 + (Math.sin(i * 0.7) * H * 0.12),
  }));

  let raf;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    t += 0.008;

    /* Document outlines float gently */
    docs.forEach(d => {
      const floatY = Math.sin(t + d.phase) * 6;
      ctx.beginPath();
      ctx.rect(d.x, d.y + floatY, d.w, d.h);
      /* ⚙️ Document outline opacity */
      ctx.strokeStyle = `rgba(197,160,89,0.07)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      /* Inner lines (text simulation) */
      for (let l = 1; l <= 4; l++) {
        ctx.beginPath();
        ctx.moveTo(d.x + 8, d.y + floatY + l * (d.h / 5));
        ctx.lineTo(d.x + d.w - 8, d.y + floatY + l * (d.h / 5));
        ctx.strokeStyle = `rgba(197,160,89,0.04)`;
        ctx.stroke();
      }
    });

    /* Animated chart line */
    const progress = (Math.sin(t * 0.5) + 1) / 2;
    const visiblePts = Math.floor(progress * chartPts.length);
    if (visiblePts > 1) {
      ctx.beginPath();
      ctx.moveTo(chartPts[0].x, chartPts[0].y);
      for (let i = 1; i < visiblePts; i++) ctx.lineTo(chartPts[i].x, chartPts[i].y);
      ctx.strokeStyle = `rgba(197,160,89,0.08)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    raf = requestAnimationFrame(draw);
  };
  draw();
  return () => cancelAnimationFrame(raf);
}

function renderGrid(canvas) {
  /* ✨ Structured compliance grid with flowing connector lines */
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  let t = 0;

  const COLS = 8, ROWS = 5;
  const cellW = W / COLS, cellH = H / ROWS;

  /* Highlighted cells that "activate" sequentially */
  // const activeCells = [];
  let raf;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    t += 0.012;

    /* Grid lines */
    for (let c = 0; c <= COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * cellW, 0); ctx.lineTo(c * cellW, H);
      /* ⚙️ Grid line opacity */
      ctx.strokeStyle = `rgba(0,45,91,0.08)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * cellH); ctx.lineTo(W, r * cellH);
      ctx.strokeStyle = `rgba(0,45,91,0.08)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    /* Pulsing highlighted cells */
    const pulse = (Math.sin(t * 1.5) + 1) / 2;
    const cellIdx = Math.floor(t * 0.8) % (COLS * ROWS);
    const cc = cellIdx % COLS, cr = Math.floor(cellIdx / COLS);
    ctx.beginPath();
    ctx.rect(cc * cellW + 2, cr * cellH + 2, cellW - 4, cellH - 4);
    ctx.fillStyle = `rgba(197,160,89,${0.05 + pulse * 0.04})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(197,160,89,${0.10 + pulse * 0.06})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    /* Flowing diagonal connector */
    const flow = (t * 0.3) % 1;
    const sx = flow * W, sy = 0;
    const ex = (flow + 0.4) * W, ey = H;
    const grad = ctx.createLinearGradient(sx, sy, ex, ey);
    grad.addColorStop(0, `rgba(197,160,89,0)`);
    grad.addColorStop(0.5, `rgba(197,160,89,0.07)`);
    grad.addColorStop(1, `rgba(197,160,89,0)`);
    ctx.beginPath();
    ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;
    ctx.stroke();

    raf = requestAnimationFrame(draw);
  };
  draw();
  return () => cancelAnimationFrame(raf);
}

function renderRadar(canvas) {
  /* ✨ Expanding radar rings + rotating sweep — Benchmarks & Maturity */
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const cx = W * 0.38, cy = H * 0.5;  /* slightly left of centre */
  let t = 0;
  let raf;

  const RINGS = 5;
  const MAX_R = Math.min(W, H) * 0.42;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    t += 0.012;

    /* Static radar rings */
    for (let i = 1; i <= RINGS; i++) {
      const r = (i / RINGS) * MAX_R;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      /* ⚙️ Ring opacity — outer rings fade out */
      ctx.strokeStyle = `rgba(197,160,89,${0.09 - i * 0.014})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* Radar axes (spoke lines) */
    for (let a = 0; a < 6; a++) {
      const angle = (a / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * MAX_R, cy + Math.sin(angle) * MAX_R);
      ctx.strokeStyle = `rgba(197,160,89,0.05)`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    /* Rotating sweep sector */
    const sweep = t * 0.6;
    ctx.createConicalGradient
      ? ctx.createConicalGradient(cx, cy, sweep)
      : null; /* fallback: simple arc */

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, MAX_R, sweep, sweep + 0.8);
    ctx.closePath();
    /* ⚙️ Sweep fill opacity */
    ctx.fillStyle = `rgba(197,160,89,0.04)`;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
      cx + Math.cos(sweep + 0.8) * MAX_R,
      cy + Math.sin(sweep + 0.8) * MAX_R
    );
    ctx.strokeStyle = `rgba(197,160,89,0.12)`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* Expanding pulse rings from centre */
    for (let p = 0; p < 3; p++) {
      const phase = ((t * 0.4 + p * 0.33) % 1);
      const pr = phase * MAX_R;
      ctx.beginPath();
      ctx.arc(cx, cy, pr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(197,160,89,${0.07 * (1 - phase)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    raf = requestAnimationFrame(draw);
  };
  draw();
  return () => cancelAnimationFrame(raf);
}

const RENDERERS = {
  network:   renderNetwork,
  documents: renderDocuments,
  grid:      renderGrid,
  radar:     renderRadar,
};

/* ── Main component ──────────────────────────────────────────── */
export default function IntelDisplay() {
  const [activeIdx, setActiveIdx]   = useState(0);
  const [transitioning, setTrans]   = useState(false);
  const [paused, setPaused]         = useState(false);
  const canvasRef   = useRef(null);
  const sectionRef  = useRef(null);
  const timerRef    = useRef(null);
  const cleanupRef  = useRef(null);   /* canvas renderer cleanup fn */

  const active = PILLARS[activeIdx];

  /* ── Typewriter — re-triggers on activeIdx change */
  const typedSub = useTypewriter(active.sub, 16, activeIdx);

  /* ── Switch pillar with transition ─────────────────────── */
  const switchTo = useCallback((idx) => {
    if (idx === activeIdx) return;
    setTrans(true);
    setTimeout(() => {
      setActiveIdx(idx);
      requestAnimationFrame(() => setTrans(false));
    }, 300);
  }, [activeIdx]);

  /* ── Auto-rotate timer ───────────────────────────────────── */
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActiveIdx(i => (i + 1) % PILLARS.length);
    }, SECTION.interval);
    return () => clearInterval(timerRef.current);
  }, [paused, activeIdx]);

  /* ── Canvas background renderer ─────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    /* Resize canvas to match its CSS size */
    const rect = canvas.getBoundingClientRect();
    canvas.width  = rect.width  || canvas.offsetWidth;
    canvas.height = rect.height || canvas.offsetHeight;

    /* Cancel previous renderer */
    if (cleanupRef.current) cleanupRef.current();

    const renderer = RENDERERS[active.bg];
    if (renderer) cleanupRef.current = renderer(canvas);
    return () => { if (cleanupRef.current) cleanupRef.current(); };
  }, [activeIdx, active.bg]);

  /* ── Scroll reveal ───────────────────────────────────────── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── Keyboard navigation ─────────────────────────────────── */
  const onKeyDown = (e, idx) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); switchTo(idx); }
    if (e.key === "ArrowRight") switchTo((activeIdx + 1) % PILLARS.length);
    if (e.key === "ArrowLeft")  switchTo((activeIdx - 1 + PILLARS.length) % PILLARS.length);
  };

  return (
    <section className="intel-section custom_padding__sections " ref={sectionRef} id="intel-display">
      <div className="container">

        {/* ── Section header ─────────────────────────────────── */}
        <div className="intel-header reveal">
          <span className="section-label">{SECTION.label}</span>
          <h2 className="intel-heading">
            {SECTION.heading.split("\n").map((line, i) => (
              <span key={i} className={i === 1 ? "intel-heading--accent" : ""}>
                {line}{i === 0 && <br />}
              </span>
            ))}
          </h2>
        </div>

        {/* ── Main display panel ─────────────────────────────── */}
        <div className="intel-panel reveal delay-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* ✨ Animated canvas background — behind all content
              ⚠️ pointer-events:none keeps all clicks going to content */}
          <canvas ref={canvasRef} className="intel-canvas" aria-hidden="true" />

          <div className="intel-panel__glass" aria-hidden = "true"></div>

          {/* ✨ Dark gradient overlay keeps text readable regardless of bg */}
          <div className="intel-panel__overlay " aria-hidden="true" />

          {/* ── Left: Tab rail ─────────────────────────────────
              ⚠️ role="tablist" + role="tab" for keyboard/screen-reader access */}
          <div className="intel-tabs" role="tablist" aria-label="Intelligence pillars">
            {PILLARS.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={i === activeIdx}
                aria-controls={`intel-panel-${p.id}`}
                className={`intel-tab${i === activeIdx ? " intel-tab--active" : ""}`}
                onClick={() => switchTo(i)}
                onMouseEnter={() => switchTo(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                tabIndex={i === activeIdx ? 0 : -1}
              >
                {/* ✨ Active indicator line */}
                <span className="intel-tab__bar" aria-hidden="true" />
                <span className="intel-tab__num">0{i + 1}</span>
                <span className="intel-tab__label">{p.tab}</span>
              </button>
            ))}

            {/* ✨ Progress bar — fills during auto-rotation interval
                ⚠️ animation-duration must match SECTION.interval in ms */}
            <div
              className={`intel-progress${paused ? " intel-progress--paused" : ""}`}
              style={{ animationDuration: `${SECTION.interval}ms` }}
              key={`${activeIdx}-${paused}`}  /* ⚠️ key reset restarts animation */
              aria-hidden="true"
            />
          </div>

          {/* ── Right: Content area ────────────────────────────── */}
          <div
            id={`intel-panel-${active.id}`}
            role="tabpanel"
            className={`intel-content${transitioning ? " intel-content--out" : " intel-content--in"}`}
          >
            {/* Pillar number watermark */}
            <span className="intel-content__watermark" aria-hidden="true">
              0{activeIdx + 1}
            </span>

            <div className="intel-content__tag">{active.tab}</div>

            <h3 className="intel-content__title">{active.title}</h3>

            {/* ✨ Typewriter sub text — cursor blinks while typing */}
            <p className="intel-content__sub">
              {typedSub}
              <span className="intel-cursor" aria-hidden="true" />
            </p>

            {/* Tags */}
            <div className="intel-tags" aria-label="Related topics">
              {active.tags.map(tag => (
                <span key={tag} className="intel-tag">{tag}</span>
              ))}
            </div>

            {/* ✨ Dot progress indicators (clickable) */}
            <div className="intel-dots" role="group" aria-label="Pillar navigation">
              {PILLARS.map((p, i) => (
                <button
                  key={p.id}
                  className={`intel-dot${i === activeIdx ? " intel-dot--active" : ""}`}
                  onClick={() => switchTo(i)}
                  aria-label={`Go to ${p.tab}`}
                  aria-current={i === activeIdx}
                />
              ))}
            </div>
          </div>

        </div>{/* /intel-panel */}
      </div>{/* /container */}
    </section>
  );
}