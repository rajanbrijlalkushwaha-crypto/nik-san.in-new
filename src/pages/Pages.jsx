import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CATEGORIES, PRODUCTS, CERTS, CLIENTS, COMPANY } from "../data/site.js";
import { ProductCard, SecHead, TLink } from "../components/ui.jsx";
import Icon from "../components/icons.jsx";
import EnquiryForm, { ContactCards } from "../components/EnquiryForm.jsx";
import { AboutBlock, Advantages, CTABand, Industries as IndustriesGrid } from "./Home.jsx";

export function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} — Nik-San Enterprises` : "Nik-San Enterprises — Oil & Gas Pipeline Equipment"; }, [t]);
}

export function PageHero({ eyebrow, title, text, crumb, img = "/img/about-1.jpeg" }) {
  return (
    <section className="phero">
      <img className="phero__bg" src={img} alt="" />
      <div className="wrap phero__inner">
        <div className="crumbs reveal"><TLink to="/">Home</TLink><Icon name="chevron" size={13} className="rot" />{crumb}</div>
        <span className="kicker kicker--light reveal">{eyebrow}</span>
        <h1 className="reveal">{title}</h1>
        {text && <p className="reveal">{text}</p>}
      </div>
    </section>
  );
}

/* =================== ABOUT =================== */
export function About() {
  useTitle("About Us");
  const VALUES = [
    { icon: "gauge", t: "Our Goal", d: "To be a well-recognised brand that always delivers the best-quality oil and gas pipeline products, and keeps earning customer trust with every order." },
    { icon: "shield", t: "Our Promise", d: "High-grade raw materials, modern manufacturing and strict quality checks, so every product performs as specified." },
    { icon: "truck", t: "Our Service", d: "Fast quotations, honest lead times and dispatch within 24–48 hours for most standard sizes." }
  ];
  return (
    <>
      <PageHero eyebrow="About Us" title={<>A trusted name in <span className="hl">pipeline equipment</span></>} crumb="About"
        text="Manufacturer, exporter and supplier of oil & gas pipeline products, Ahmedabad, Gujarat." />
      <AboutBlock />
      <section className="sec sec--tint">
        <div className="wrap">
          <SecHead center eyebrow="What drives us" title={<>Purpose, promise &amp; <span className="hl">performance</span></>} />
          <div className="vgrid">
            {VALUES.map((v, i) => (
              <div className="vcard reveal" key={v.t} style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="advi__ico"><Icon name={v.icon} size={24} /></span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
          <div className="sister reveal">
            <div>
              <span className="kicker">Group company</span>
              <h3>{COMPANY.pipefit.name}</h3>
              <p>Our sister concern supplies pipes &amp; pipe fittings (elbows, tees, reducers, caps and flanges), so you can source a complete pipeline package from one partner.</p>
            </div>
            <div className="sister__ct">
              <a href={`tel:${COMPANY.pipefit.phoneRaw}`}><Icon name="phone" size={16} /> {COMPANY.pipefit.phone}</a>
              <a href={`mailto:${COMPANY.pipefit.email}`}><Icon name="mail" size={16} /> {COMPANY.pipefit.email}</a>
            </div>
          </div>
        </div>
      </section>
      <Advantages />
      <CTABand />
    </>
  );
}

/* =================== PRODUCTS =================== */
export function Products() {
  useTitle("Products");
  const { hash } = useLocation();
  const valid = (h) => CATEGORIES.some((c) => c.id === h);
  const [filter, setFilter] = useState(valid(hash.slice(1)) ? hash.slice(1) : "all");
  const [q, setQ] = useState("");

  useEffect(() => { const h = hash.slice(1); if (valid(h)) setFilter(h); }, [hash]);

  const list = useMemo(() => PRODUCTS.filter((p) =>
    (filter === "all" || p.cat === filter) &&
    (!q || (p.name + " " + p.desc + " " + Object.values(p.specs).join(" ")).toLowerCase().includes(q.toLowerCase()))
  ), [filter, q]);

  const choose = (f) => {
    setFilter(f);
    window.history.replaceState(null, "", f === "all" ? "/products" : `/products#${f}`);
  };
  const cat = CATEGORIES.find((c) => c.id === filter);

  return (
    <>
      <PageHero eyebrow="Our Products" title={<>Oil &amp; gas <span className="hl">pipeline equipment</span></>} crumb="Products"
        img="/img/slide-old.jpeg" text="Ten product lines for pipeline construction, protection, sealing and flow control." />
      <section className="sec">
        <div className="wrap catalog">
          <aside className="catalog__side reveal">
            <div className="search">
              <Icon name="search" size={18} />
              <input placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
            </div>
            <h4>Categories</h4>
            <button className={`catbtn ${filter === "all" ? "is-active" : ""}`} onClick={() => choose("all")}>
              All products <span>{PRODUCTS.length}</span>
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} className={`catbtn ${filter === c.id ? "is-active" : ""}`} onClick={() => choose(c.id)}>
                {c.name} <span>{PRODUCTS.filter((p) => p.cat === c.id).length}</span>
              </button>
            ))}
            <div className="side-cta">
              <h4>Need help choosing?</h4>
              <p>Talk to our sales team for sizing and material advice.</p>
              <a href={`tel:${COMPANY.phoneRaw}`} className="sbtn sbtn--accent sbtn--block"><Icon name="phone" size={15} /> {COMPANY.phone}</a>
            </div>
          </aside>
          <div>
            <div className="catalog__head">
              <div>
                <h2>{cat ? cat.name : "All products"}</h2>
                <p>{cat ? cat.short : "Browse the full Nik-San range"} · {list.length} item{list.length === 1 ? "" : "s"}</p>
              </div>
            </div>
            <div className="pgrid" key={filter + q}>
              {list.map((p, i) => <ProductCard key={p.id} p={p} reveal={false} style={{ animationDelay: `${i * 0.05}s` }} />)}
            </div>
            {!list.length && (
              <div className="empty">No products match “{q}”. <TLink to="/contact" className="textlink">Ask our team</TLink></div>
            )}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}

/* =================== INDUSTRIES =================== */
export function IndustriesPage() {
  useTitle("Industries");
  return (
    <>
      <PageHero eyebrow="Industries" title={<>Built for every <span className="hl">industry we serve</span></>} crumb="Industries"
        img="/img/about-old-2.jpeg" text="From cross-country pipelines to city gas networks, refineries and process plants." />
      <IndustriesGrid head={false} />
      <CTABand />
    </>
  );
}

/* =================== QUALITY & CLIENTS =================== */
export function Quality() {
  useTitle("Clients & Certificates");
  const [zoom, setZoom] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <PageHero eyebrow="Clients & Certificates" title={<>Certified quality, <span className="hl">trusted clients</span></>} crumb="Clients" />
      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Our Clients" title={<>In good <span className="hl">company</span></>}
            text="We are proud to supply leading names across India’s oil, gas and process industries." />
          <div className="lgrid">
            {CLIENTS.map((src, i) => (
              <div className="logo-card reveal" key={src} style={{ transitionDelay: `${(i % 5) * 0.05}s` }}>
                <img src={src} alt="Client logo" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec--tint">
        <div className="wrap">
          <SecHead eyebrow="Certificates" title={<>Our credentials, <span className="hl">on record</span></>}
            text="We manufacture and supply to ISO 9001:2015. Click any certificate to enlarge it." />
          <div className="certs">
            {CERTS.map((c, i) => (
              <figure className="cert reveal" key={c.title} style={{ transitionDelay: `${i * 0.08}s` }} onClick={() => setZoom(c.img)}>
                <div className="cert__img"><img src={c.img} alt={c.title} loading="lazy" /></div>
                <figcaption><b>{c.title}</b><span>{c.sub}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
      <div className={`lightbox ${zoom ? "is-open" : ""}`} onClick={() => setZoom(null)}>
        {zoom && <img src={zoom} alt="Certificate" />}
      </div>
    </>
  );
}

/* =================== CONTACT =================== */
export function Contact() {
  useTitle("Contact Us");
  return (
    <>
      <PageHero eyebrow="Contact Us" title={<>Let’s talk about <span className="hl">your project</span></>} crumb="Contact"
        text="Call, email, WhatsApp or send an enquiry. We reply within one working day." />
      <section className="sec">
        <div className="wrap contact2">
          <div>
            <span className="kicker reveal">Get in touch</span>
            <h2 className="reveal">We’re here to <span className="hl">help.</span></h2>
            <p className="lead reveal">{COMPANY.address}<br />{COMPANY.hours}</p>
            <ContactCards />
            <div className="divcards reveal">
              <div><small>Pipeline Equipments</small><b>{COMPANY.name}</b><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
              <div><small>{COMPANY.pipefit.division}</small><b>{COMPANY.pipefit.name}</b><a href={`tel:${COMPANY.pipefit.phoneRaw}`}>{COMPANY.pipefit.phone}</a> · <a href={`mailto:${COMPANY.pipefit.email}`}>{COMPANY.pipefit.email}</a></div>
            </div>
          </div>
          <EnquiryForm />
        </div>
        <div className="wrap">
          <div className="map reveal">
            <iframe title="Nik-San Enterprises location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent("The Newyork Empire, Naroda, Ahmedabad 382330")}&output=embed`} />
          </div>
        </div>
      </section>
    </>
  );
}

/* =================== 404 =================== */
export function NotFound() {
  useTitle("Page not found");
  return (
    <PageHero eyebrow="Error 404" title={<>This line has a <span className="hl">leak.</span></>} crumb="404"
      text="The page you were looking for doesn’t exist. Head back home or browse our products." />
  );
}
