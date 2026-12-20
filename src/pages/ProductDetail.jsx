import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { PRODUCTS, COMPANY, CATEGORIES, catName } from "../data/site.js";
import { Arrow, ProductCard, ProductMedia, Social, TLink, SecHead } from "../components/ui.jsx";
import Icon from "../components/icons.jsx";
import { NotFound } from "./Pages.jsx";
import { CTABand } from "./Home.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const idx = PRODUCTS.findIndex((p) => p.id === id);
  const p = PRODUCTS[idx];

  useEffect(() => { if (p) document.title = `${p.name} — Nik-San Enterprises`; }, [p]);
  if (!p) return <NotFound />;

  const prevP = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextP = PRODUCTS[(idx + 1) % PRODUCTS.length];
  const related = [...PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id), ...PRODUCTS.filter((x) => x.cat !== p.cat && x.img)].slice(0, 4);
  const specs = Object.entries(p.specs);
  const catNo = String(CATEGORIES.findIndex((c) => c.id === p.cat) + 1).padStart(2, "0");
  const quote = `/contact?product=${encodeURIComponent(catName(p.cat))}`;

  return (
    <div key={p.id}>
      <section className="pd">
        <div className="wrap">
          <div className="pd__crumbs pd-in" style={{ "--d": ".05s" }}>
            <TLink to="/">Home</TLink><span>/</span><TLink to="/products">Products</TLink><span>/</span>
            <TLink to={`/products#${p.cat}`}>{catName(p.cat)}</TLink><span>/</span><b>{p.name}</b>
          </div>
          <div className="pd__grid">
            <Stage p={p} catNo={catNo} />
            <div className="pd__info">
              <span className="kicker pd-in" style={{ "--d": ".35s" }}>{catName(p.cat)}</span>
              <h1 className="pd__title">
                {p.name.split(" ").map((w, i) => (
                  <span className="pd__word" key={i}><span style={{ "--d": `${0.4 + i * 0.07}s` }}>{w}</span></span>
                ))}
              </h1>
              <p className="pd__desc pd-in" style={{ "--d": ".65s" }}>{p.desc}</p>
              <div className="pd__chips pd-in" style={{ "--d": ".75s" }}>
                {specs.slice(0, 3).map(([k, v]) => (
                  <div key={k}><small>{k}</small><span>{v}</span></div>
                ))}
              </div>
              <div className="pd__actions pd-in" style={{ "--d": ".85s" }}>
                <TLink to={quote} className="sbtn sbtn--solid sbtn--lg">Request a Quote <Arrow /></TLink>
                <a className="sbtn sbtn--wa sbtn--lg" target="_blank" rel="noopener"
                   href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello Nik-San, I would like a quote for ${p.name}.`)}`}>
                  <span className="ico">{Social.whatsapp}</span> WhatsApp
                </a>
              </div>
              <ul className="pd__trust pd-in" style={{ "--d": ".95s" }}>
                <li>Made to ISO 9001:2015</li>
                <li>Custom sizes &amp; materials</li>
                <li>Pan-India &amp; export supply</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec pd-specs">
        <div className="wrap pd-specs__grid">
          <div>
            <span className="kicker kicker--light reveal">Technical Specifications</span>
            <h2 className="reveal">Every detail, <span className="hl">specified.</span></h2>
            <p className="lede reveal" style={{ marginTop: 24 }}>
              Need a size, class or material that isn’t listed? We manufacture to drawing. Send us your datasheet.
            </p>
            <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Datasheet request: " + p.name)}`} className="sbtn sbtn--outline-light sbtn--lg reveal" style={{ marginTop: 16 }}>
              Request datasheet <Arrow />
            </a>
          </div>
          <dl className="pd-table">
            {specs.map(([k, v], i) => (
              <div className="reveal" key={k} style={{ transitionDelay: `${i * 0.05}s` }}>
                <dt><span>{String(i + 1).padStart(2, "0")}</span>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav className="pd-nav" aria-label="More products">
        <TLink to={`/products/${prevP.id}`} className="pd-nav__item">
          <small>← Previous</small><strong>{prevP.name}</strong>
        </TLink>
        <TLink to={`/products/${nextP.id}`} className="pd-nav__item pd-nav__item--next">
          <small>Next →</small><strong>{nextP.name}</strong>
        </TLink>
      </nav>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="You may also need" title={<>Related <span className="hl">products</span></>}
            action={<TLink to="/products" className="textlink">Full catalogue <Icon name="arrow" size={16} /></TLink>} />
          <div className="pgrid pgrid--4">
            {related.map((r, i) => <ProductCard key={r.id} p={r} style={{ transitionDelay: `${i * 0.08}s` }} />)}
          </div>
        </div>
      </section>
      <CTABand />
    </div>
  );
}

/* Big image stage with mouse-follow zoom */
function Stage({ p, catNo }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || !p.img) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="pd__stage" ref={ref} onMouseMove={move}>
      <span className="pd__bignum" aria-hidden="true">{catNo}</span>
      <span className="pd__ring" aria-hidden="true" />
      <div className="pd__img"><ProductMedia p={p} /></div>
      {p.img && <span className="pd__hint">Hover to zoom</span>}
    </div>
  );
}
