import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { catName } from "../data/site.js";
import Icon from "./icons.jsx";

/* ---------- Page transition context ---------- */
export const TransitionCtx = createContext({ go: () => {} });
export const useSite = () => useContext(TransitionCtx);

/* Link that plays the curtain before navigating */
export function TLink({ to, children, className, onClick, ...rest }) {
  const { go } = useSite();
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick && onClick(e);
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function useTransitionNav() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);
  const go = (to) => {
    const [path, hash] = to.split("#");
    if ((path || "/") === window.location.pathname) {
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setLeaving(true);
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => setLeaving(false));
    }, 600);
  };
  return { leaving, go };
}

/* ---------- Reveal-on-scroll (re-scans on each route) ---------- */
export function useRevealScan(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    const scan = () =>
      document.querySelectorAll(".reveal:not(.is-in), .reveal-img:not(.is-in), .split:not(.is-in)").forEach((el) => io.observe(el));
    const t = setTimeout(scan, 50);
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => {
      clearTimeout(t);
      io.disconnect();
      mo.disconnect();
    };
  }, [dep]);
}

/* ---------- Split headline (line-by-line rise) ---------- */
export function Lines({ lines, as: Tag = "h2", className = "" }) {
  return (
    <Tag className={`split ${className}`}>
      {lines.map((l, i) => (
        <span className="split-line" key={i}>
          <span style={{ transitionDelay: `${i * 0.1}s` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const k = Math.min((t - t0) / 1800, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - k, 4))));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-GB")}
      {suffix}
    </span>
  );
}

/* ---------- Icons ---------- */
export const Arrow = ({ size = 16 }) => (
  <svg className="arr" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const ph = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
export const PRODUCT_ICONS = {
  pig: (<svg viewBox="0 0 120 80" {...ph}><rect x="14" y="22" width="92" height="36" rx="18" /><path d="M30 22v36M46 22v36M74 22v36M90 22v36M4 40h10M106 40h10" /></svg>),
  joint: (<svg viewBox="0 0 120 80" {...ph}><path d="M4 30h34v20H4M116 30H82v20h34" /><rect x="38" y="18" width="44" height="44" rx="4" /><path d="M60 18v44" strokeDasharray="4 4" /></svg>),
  clamp: (<svg viewBox="0 0 120 80" {...ph}><circle cx="60" cy="40" r="26" /><circle cx="60" cy="40" r="18" /><path d="M34 40H20M86 40h14M20 32v16M100 32v16" /></svg>),
  seal: (<svg viewBox="0 0 120 80" {...ph}><circle cx="60" cy="40" r="30" /><circle cx="60" cy="40" r="14" /><path d="M60 10v16M60 54v16M30 40h16M74 40h16" /></svg>),
  strainer: (<svg viewBox="0 0 120 80" {...ph}><path d="M4 26h112v16H4z" /><path d="M50 42l20 28h12L62 42" /><path d="M56 50h16M60 58h14" strokeDasharray="3 3" /></svg>),
  fitting: (<svg viewBox="0 0 120 80" {...ph}><path d="M10 22h40a28 28 0 0 1 28 28v24M10 42h40a8 8 0 0 1 8 8v24M10 16v32M52 74h32" /></svg>),
  pump: (<svg viewBox="0 0 120 80" {...ph}><rect x="8" y="26" width="46" height="34" rx="3" /><rect x="54" y="20" width="54" height="40" rx="3" /><path d="M68 20V8M81 20V8M94 20V8M4 70h112" /></svg>)
};

export function ProductMedia({ p }) {
  if (p.img) return <img src={p.img} alt={p.name} loading="lazy" width="462" height="356" />;
  return <div className="p-card__ph" aria-hidden="true">{PRODUCT_ICONS[p.icon] || PRODUCT_ICONS.fitting}</div>;
}

/* ---------- Informative product card (Read More + Get Quote) ---------- */
export function InfoCard({ title, img, icon, points = [], more, quote, tag, style, reveal = true }) {
  return (
    <article className={`icard ${reveal ? "reveal" : "is-entering"}`} style={style}>
      <TLink to={more} className="icard__media" aria-label={title}>
        {img ? <img src={img} alt={title} loading="lazy" width="462" height="356" />
             : <div className="p-card__ph" aria-hidden="true">{PRODUCT_ICONS[icon] || PRODUCT_ICONS.fitting}</div>}
        {tag && <span className="icard__tag">{tag}</span>}
      </TLink>
      <div className="icard__body">
        <h3><TLink to={more}>{title}</TLink></h3>
        <ul className="icard__pts">
          {points.slice(0, 2).map((pt) => <li key={pt}><Icon name="check" size={17} />{pt}</li>)}
        </ul>
        <div className="icard__btns">
          <TLink to={more} className="sbtn sbtn--ghost">Read More <Icon name="arrow" size={15} /></TLink>
          <TLink to={quote} className="sbtn sbtn--solid"><Icon name="chat" size={15} /> Get Quote</TLink>
        </div>
      </div>
    </article>
  );
}

export function ProductCard({ p, reveal = true, style }) {
  const points = Object.entries(p.specs).slice(0, 2).map(([k, v]) => `${k}: ${v}`);
  return (
    <InfoCard title={p.name} img={p.img} icon={p.icon} points={points} tag={catName(p.cat)} style={style} reveal={reveal}
      more={`/products/${p.id}`} quote={`/contact?product=${encodeURIComponent(catName(p.cat))}`} />
  );
}

export function CategoryCard({ c, style }) {
  return (
    <InfoCard title={c.name} img={c.img} icon={c.icon} points={c.points} style={style}
      more={`/products#${c.id}`} quote={`/contact?product=${encodeURIComponent(c.name)}`} />
  );
}

/* Section heading in the informative style */
export function SecHead({ eyebrow, title, text, action, center }) {
  return (
    <div className={`shead ${center ? "shead--center" : ""}`}>
      <div>
        <span className="kicker reveal">{eyebrow}</span>
        <h2 className="reveal">{title}</h2>
        {text && <p className="reveal">{text}</p>}
      </div>
      {action && <div className="reveal">{action}</div>}
    </div>
  );
}

/* ---------- Social icons ---------- */
export const Social = {
  facebook: (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z" /></svg>),
  linkedin: (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z" /></svg>),
  instagram: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>),
  whatsapp: (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.43 1.32-1.97 1.37-.5.05-.98.24-3.31-.69-2.8-1.1-4.57-3.97-4.71-4.15-.13-.18-1.12-1.5-1.12-2.86 0-1.36.71-2.03.97-2.31.25-.28.55-.35.73-.35l.53.01c.17.01.4-.06.62.48.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.1.18-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.17-.19.7-.81.88-1.09.18-.28.37-.23.62-.14.25.09 1.61.76 1.89.9.28.14.46.21.53.32.07.12.07.66-.17 1.34z" /></svg>)
};
