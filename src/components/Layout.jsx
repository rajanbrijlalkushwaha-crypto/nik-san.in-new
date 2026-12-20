import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { COMPANY, CATEGORIES } from "../data/site.js";
import { TransitionCtx, TLink, useTransitionNav, useRevealScan, Social } from "./ui.jsx";
import Icon from "./icons.jsx";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products", mega: true },
  { to: "/industries", label: "Industries" },
  { to: "/quality", label: "Clients" },
  { to: "/contact", label: "Contact" }
];

export default function Layout() {
  const { pathname } = useLocation();
  const { leaving, go } = useTransitionNav();
  const [loaded, setLoaded] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useRevealScan(pathname);

  useEffect(() => {
    const done = () => setTimeout(() => setLoaded(true), 300);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    const safety = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(safety);
  }, []);

  useEffect(() => {
    const bar = document.querySelector(".progress");
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menu);
    document.body.classList.toggle("no-scroll", menu);
  }, [menu]);

  const bodyState = !loaded ? "" : leaving ? "is-leaving" : "is-loaded";
  useEffect(() => {
    document.body.classList.remove("is-loaded", "is-leaving");
    if (bodyState) document.body.classList.add(bodyState);
  }, [bodyState]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent("Hello Nik-San, I have an enquiry.")}`;

  return (
    <TransitionCtx.Provider value={{ go }}>
      <div className="progress" />
      <div className="curtain" aria-hidden="true">
        <img src="/img/logo.jpeg" alt="" className="curtain__logo" />
      </div>

      <div className="topbar">
        <div className="wrap">
          <span className="topbar__tag">Oil &amp; Gas Pipeline Equipment Manufacturer &amp; Exporter · Est. 2021</span>
          <div className="topbar__list">
            <a href={`tel:${COMPANY.phoneRaw}`}><Icon name="phone" size={14} />{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`}><Icon name="mail" size={14} />{COMPANY.email}</a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap">
          <TLink to="/" className="brand" aria-label="Nik-San Enterprises home">
            <img src="/img/logo.jpeg" alt="Nik-San Enterprises" width="474" height="188" />
          </TLink>
          <nav className="pnav" aria-label="Primary">
            {NAV.map((n) =>
              n.mega ? (
                <div className="pnav__drop" key={n.to}>
                  <TLink to={n.to} className={`pill ${isActive(n.to) ? "is-active" : ""}`}>
                    {n.label} <Icon name="chevron" size={14} />
                  </TLink>
                  <div className="mega">
                    <div className="mega__grid">
                      {CATEGORIES.map((c) => (
                        <TLink key={c.id} to={`/products#${c.id}`} className="mega__item">
                          <span className="mega__dot" />
                          <span><b>{c.name}</b><small>{c.short}</small></span>
                        </TLink>
                      ))}
                    </div>
                    <TLink to="/products" className="mega__all">View all products <Icon name="arrow" size={15} /></TLink>
                  </div>
                </div>
              ) : (
                <TLink key={n.to} to={n.to} className={`pill ${isActive(n.to) ? "is-active" : ""}`}>{n.label}</TLink>
              )
            )}
          </nav>
          <div className="header__act">
            <a className="hcall" href={`tel:${COMPANY.phoneRaw}`} aria-label="Call us">
              <span className="hcall__ico"><Icon name="phone" size={18} /></span>
              <span className="hcall__txt"><small>Call us anytime</small><b>{COMPANY.phone}</b></span>
            </a>
            <a className="hicon hicon--wa" href={wa} target="_blank" rel="noopener" aria-label="WhatsApp">{Social.whatsapp}</a>
            <TLink to="/contact" className="sbtn sbtn--accent sbtn--lg header__quote">Get a Quote <Icon name="arrow" size={16} /></TLink>
            <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-menu" aria-hidden={!menu}>
        <nav>
          {NAV.map((n) => (
            <TLink key={n.to} to={n.to} onClick={() => setMenu(false)}>{n.label}</TLink>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <TLink to="/contact" className="sbtn sbtn--solid sbtn--lg" onClick={() => setMenu(false)}>Get a Quote</TLink>
          <a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
      </div>

      {/* floating side contact rail */}
      <div className="rail" aria-label="Quick contact">
        <TLink to="/contact" className="rail__btn rail__btn--enq"><Icon name="chat" size={20} /><span>Enquiry</span></TLink>
        <a href={wa} target="_blank" rel="noopener" className="rail__btn rail__btn--wa">{Social.whatsapp}<span>WhatsApp</span></a>
        <a href={`tel:${COMPANY.phoneRaw}`} className="rail__btn rail__btn--call"><Icon name="phone" size={20} /><span>Call now</span></a>
      </div>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap footer__grid">
          <div className="footer__about">
            <div className="footer__logo"><img src="/img/logo.jpeg" alt="Nik-San Enterprises" /></div>
            <p>
              Nik-San Enterprises is an Ahmedabad-based manufacturer, exporter and supplier of oil &amp; gas pipeline
              equipment, including alignment clamps, metallic gaskets, valves, pigs and insulating joints, made to ISO 9001:2015.
            </p>
            <div className="socials">
              <a href={COMPANY.social.facebook} target="_blank" rel="noopener" aria-label="Facebook">{Social.facebook}</a>
              <a href={COMPANY.social.instagram} target="_blank" rel="noopener" aria-label="Instagram">{Social.instagram}</a>
              <a href={COMPANY.social.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">{Social.linkedin}</a>
              <a href={wa} target="_blank" rel="noopener" aria-label="WhatsApp">{Social.whatsapp}</a>
            </div>
          </div>
          <div>
            <h5>Quick Links</h5>
            <ul>{NAV.map((n) => <li key={n.to}><TLink to={n.to}>{n.label}</TLink></li>)}</ul>
          </div>
          <div>
            <h5>Our Products</h5>
            <ul>{CATEGORIES.map((c) => <li key={c.id}><TLink to={`/products#${c.id}`}>{c.name}</TLink></li>)}</ul>
          </div>
          <div>
            <h5>Get In Touch</h5>
            <ul className="footer__contact">
              <li><span className="fi"><Icon name="pin" size={17} /></span><span><b>Office:</b> {COMPANY.address}</span></li>
              <li><span className="fi"><Icon name="phone" size={17} /></span><a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a></li>
              <li><span className="fi"><Icon name="phone" size={17} /></span><span><a href={`tel:${COMPANY.pipefit.phoneRaw}`}>{COMPANY.pipefit.phone}</a><small> (Pipes &amp; Fittings)</small></span></li>
              <li><span className="fi"><Icon name="mail" size={17} /></span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><span className="fi"><Icon name="clock" size={17} /></span><span>{COMPANY.hours}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer__caps">
          <div className="wrap">
            <p><b><Icon name="layers" size={15} /> Business capabilities:</b>
              <span>Pipeline Equipment Manufacturer in India</span><span>Metallic Gasket Supplier</span><span>Pipeline Equipment Exporter from India</span></p>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="wrap">
            <span>© {new Date().getFullYear()} Nik-San Enterprises. All rights reserved.</span>
            <span className="footer__motto">Built for the pipeline</span>
          </div>
        </div>
      </footer>
    </TransitionCtx.Provider>
  );
}
