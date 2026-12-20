import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES, PRODUCTS } from "../data/site.js";
import { Arrow, TLink } from "./ui.jsx";

export default function HeroSlider() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(null);
  const [dir, setDir] = useState(1);
  const touch = useRef(null);
  const n = SLIDES.length;

  const goTo = useCallback((i, d) => {
    setCur((c) => {
      const next = (i + n) % n;
      if (next === c) return c;
      setPrev(c);
      setDir(d ?? (next > c ? 1 : -1));
      return next;
    });
  }, [n]);
  const next = useCallback(() => setCur((c) => { setPrev(c); setDir(1); return (c + 1) % n; }), [n]);
  const back = useCallback(() => setCur((c) => { setPrev(c); setDir(-1); return (c - 1 + n) % n; }), [n]);

  useEffect(() => {
    const k = (e) => {
      if (e.target.closest("input,textarea,select")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [next, back]);

  return (
    <section
      className={`slider dir-${dir > 0 ? "next" : "prev"}`}
      aria-roledescription="carousel"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) dx < 0 ? next() : back();
        touch.current = null;
      }}
    >
      {SLIDES.map((s, i) => {
        const p = PRODUCTS.find((x) => x.id === s.product);
        const state = i === cur ? "is-active" : i === prev ? "is-prev" : "";
        return (
          <div className={`slide ${state}`} key={i} aria-hidden={i !== cur} role="group" aria-label={`Slide ${i + 1} of ${n}`}>
            <div className="slide__bg"><img src={s.img} alt="" {...(i === 0 ? { fetchpriority: "high" } : { loading: "lazy" })} /></div>
            <div className="wrap slide__inner">
              <div className="slide__copy">
                <span className="kicker slide__a" style={{ "--d": ".25s" }}>{s.eyebrow}</span>
                <h1 className="slide__title">
                  {s.title.map((line, li) => (
                    <span className="slide__line" key={li}>
                      <span style={{ "--d": `${0.35 + li * 0.12}s` }} className={li === s.accent ? "acc" : ""}>{line}</span>
                    </span>
                  ))}
                </h1>
                <p className="slide__a" style={{ "--d": ".8s" }}>{s.text}</p>
                <div className="slide__actions slide__a" style={{ "--d": ".95s" }}>
                  <TLink to="/products" className="sbtn sbtn--solid sbtn--lg" tabIndex={i === cur ? 0 : -1}>Explore Products <Arrow /></TLink>
                  <TLink to="/contact" className="sbtn sbtn--ghost sbtn--lg" tabIndex={i === cur ? 0 : -1}>Request a Quote</TLink>
                </div>
              </div>
              {p && (
                <TLink to={`/products/${p.id}`} className="slide__card" tabIndex={i === cur ? 0 : -1}>
                  <span className="slide__card-tag">Featured product</span>
                  <div className="slide__card-img"><img src={p.img} alt={p.name} /></div>
                  <div className="slide__card-foot">
                    <strong>{p.name}</strong>
                    <span className="slide__card-go"><Arrow /></span>
                  </div>
                </TLink>
              )}
            </div>
          </div>
        );
      })}

      <div className="slider__ui wrap">
        <div className="slider__tabs">
          {SLIDES.map((s, i) => (
            <button key={i} className={`slider__tab ${i === cur ? "is-active" : ""}`} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}>
              <span className="slider__num">0{i + 1}</span>
              <span className="slider__lbl">{s.label || s.eyebrow}</span>
              <span className="slider__bar">
                <i key={i === cur ? `a${cur}` : "x"} onAnimationEnd={i === cur ? next : undefined} />
              </span>
            </button>
          ))}
        </div>
        <div className="slider__arrows">
          <button onClick={back} aria-label="Previous slide"><svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M15 8H2M7 3L2 8l5 5" stroke="currentColor" strokeWidth="1.5" /></svg></button>
          <button onClick={next} aria-label="Next slide"><Arrow size={18} /></button>
        </div>
      </div>
    </section>
  );
}
