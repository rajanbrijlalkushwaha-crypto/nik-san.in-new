import { CATEGORIES, CLIENTS, STATS, ADVANTAGES, INDUSTRIES } from "../data/site.js";
import { Counter, CategoryCard, SecHead, TLink } from "../components/ui.jsx";
import Icon from "../components/icons.jsx";
import HeroSlider from "../components/HeroSlider.jsx";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <HomeIntro />
      <Stats />
      <ProductRange />
      <CTABand />
      <Clients />
    </>
  );
}

/* ---------------- Short intro (home only) ---------------- */
function HomeIntro() {
  return (
    <section className="sec sec--short">
      <div className="wrap hintro">
        <div className="reveal">
          <span className="kicker">Welcome to Nik-San Enterprises</span>
          <h2>Oil &amp; gas pipeline equipment, <span className="hl">made in Ahmedabad.</span></h2>
        </div>
        <div className="reveal">
          <p className="lead" style={{ marginTop: 0 }}>
            Since 2021 we have manufactured and supplied pipeline equipment to ISO 9001:2015, from alignment clamps
            and metallic gaskets to valves, pigs and insulating joints, rated 150# to 2500#.
          </p>
          <TLink to="/about" className="textlink">Read our story <Icon name="arrow" size={16} /></TLink>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About (used on About page) ---------------- */
export function AboutBlock() {
  const pts = [
    "Made to ISO 9001:2015",
    "Pressure classes 150# to 2500#",
    "EN 10204 3.1 certificates on request",
    "Pan-India & export supply"
  ];
  return (
    <section className="sec">
      <div className="wrap about">
        <div className="about__media reveal">
          <img src="/img/about-old-2.jpeg" alt="Cross-country pipeline construction" loading="lazy" />
          <div className="about__badge">
            <Icon name="award" size={26} />
            <div><b>Since 2021</b><span>Ahmedabad, Gujarat</span></div>
          </div>
          <div className="about__thumb"><img src="/img/products/rtj-gasket.png" alt="RTJ gaskets" loading="lazy" /></div>
        </div>
        <div>
          <span className="kicker reveal">About Nik-San Enterprises</span>
          <h2 className="reveal">Manufacturing pipeline equipment for <span className="hl">projects across India</span> and beyond.</h2>
          <p className="lead reveal">
            Nik-San Enterprises is a recognised manufacturer, exporter and supplier of high-quality oil and gas pipeline
            products. Founded in 2021 in Ahmedabad, Gujarat, we are trusted by our customers for product quality,
            on-time delivery and competitive prices.
          </p>
          <p className="reveal muted">
            All our products are made from high-grade raw materials with modern technology for dependable performance.
            We supply everything from line-up clamps for welding crews to RTJ gaskets for high-pressure flanges.
          </p>
          <ul className="checks reveal">
            {pts.map((p) => <li key={p}><Icon name="check" size={19} />{p}</li>)}
          </ul>
          <div className="btnrow reveal">
            <TLink to="/about" className="sbtn sbtn--solid sbtn--lg">More About Us <Icon name="arrow" size={16} /></TLink>
            <a href="tel:+917069147686" className="sbtn sbtn--ghost sbtn--lg"><Icon name="phone" size={16} /> +91 70691 47686</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
export function Stats() {
  return (
    <section className="stats">
      <div className="wrap stats__grid">
        {STATS.map((s, i) => (
          <div className="stat reveal" key={s.label} style={{ transitionDelay: `${i * 0.08}s` }}>
            <span className="stat__ico"><Icon name={s.icon} size={22} /></span>
            <strong>{s.plain ? s.value : <Counter to={s.value} suffix={s.suffix} />}</strong>
            <i className="stat__bar" />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Product range ---------------- */
function ProductRange() {
  return (
    <section className="sec" id="range">
      <div className="wrap">
        <SecHead eyebrow="Our Product Range" title={<>Always precise. <span className="hl">Always reliable.</span></>}
          action={<TLink to="/products" className="textlink">View all products <Icon name="arrow" size={16} /></TLink>} />
        <div className="cgrid">
          {CATEGORIES.map((c, i) => <CategoryCard key={c.id} c={c} style={{ transitionDelay: `${(i % 4) * 0.07}s` }} />)}
          <div className="cgrid__cta reveal">
            <Icon name="cog" size={34} />
            <h3>Need something custom?</h3>
            <p>We manufacture to drawing in any size, pressure class and material.</p>
            <TLink to="/contact" className="sbtn sbtn--light sbtn--lg">Send your requirement <Icon name="arrow" size={16} /></TLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Advantages ---------------- */
export function Advantages() {
  return (
    <section className="sec sec--grid">
      <div className="wrap adv">
        <div className="adv__media reveal">
          <img src="/img/slide-old.jpeg" alt="Gas pipeline station" loading="lazy" />
          <div className="adv__float">
            <b>ISO 9001:2015</b>
            <span>Certified quality management</span>
          </div>
        </div>
        <div>
          <span className="kicker reveal">Advantages</span>
          <h2 className="reveal">Equipment that <span className="hl">performs longer.</span></h2>
          <p className="lead reveal">Six commitments behind every Nik-San product, from raw material to dispatch.</p>
          <div className="adv__grid">
            {ADVANTAGES.map((a, i) => (
              <div className="advi reveal" key={a.t} style={{ transitionDelay: `${(i % 2) * 0.08}s` }}>
                <span className="advi__ico"><Icon name={a.icon} size={22} /></span>
                <div><h3>{a.t}</h3><p>{a.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA band ---------------- */
export function CTABand() {
  return (
    <section className="ctaband-wrap">
      <div className="wrap">
        <div className="ctaband reveal">
          <span className="ctaband__pill">Let’s work together</span>
          <h2>Ready to make your pipeline project <span className="hl">a reality?</span></h2>
          <p>From selection to dispatch, our team supplies equipment matched to your pipeline application.</p>
          <div className="btnrow btnrow--center">
            <TLink to="/contact" className="sbtn sbtn--accent sbtn--lg">Get Started Now <Icon name="arrow" size={16} /></TLink>
            <a href="tel:+917069147686" className="sbtn sbtn--outline-light sbtn--lg"><Icon name="phone" size={16} /> Book a call</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Clients ---------------- */
export function Clients() {
  const half = Math.ceil(CLIENTS.length / 2);
  const rows = [CLIENTS.slice(0, half), CLIENTS.slice(half)];
  return (
    <section className="sec sec--grid">
      <div className="wrap">
        <SecHead center eyebrow="Our Clients" title={<>Trusted by <span className="hl">industry leaders</span></>}
          text="We are proud to supply leading names across India’s oil, gas, power and process industries." />
      </div>
      {rows.map((row, r) => (
        <div className={`logos ${r ? "logos--rev" : ""}`} key={r}>
          <div className="logos__track">
            {[...row, ...row, ...row].map((src, i) => (
              <div className="logo-card" key={i}><img src={src} alt="Client logo" loading="lazy" /></div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------------- Industries ---------------- */
export function Industries({ head = true }) {
  return (
    <section className="sec">
      <div className="wrap">
        {head && <SecHead eyebrow="Applications" title={<>Built for every <span className="hl">industry we serve.</span></>}
          action={<TLink to="/industries" className="textlink">All industries <Icon name="arrow" size={16} /></TLink>} />}
        <div className="igrid">
          {INDUSTRIES.map((it, i) => (
            <TLink to="/products" className={`ind reveal ${it.img ? "" : "ind--plain"}`} key={it.t} style={{ transitionDelay: `${(i % 4) * 0.07}s` }}>
              {it.img ? <img src={it.img} alt="" loading="lazy" /> : <span className="ind__ico"><Icon name={it.icon} size={40} stroke={1.3} /></span>}
              <div className="ind__txt"><h3>{it.t}</h3><span>Explore <Icon name="arrow" size={14} /></span></div>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  );
}
