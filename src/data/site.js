/* Central content for the Nik-San website — edit here to update the site. */

export const COMPANY = {
  name: "Nik-San Enterprises",
  founded: 2021,
  address: "603 The Newyork Empire, Nr. Toll Plaza, S P Ring Road, Naroda, Ahmedabad, Gujarat, India – 382330",
  hours: "Mon – Sat · 9:30 am – 6:30 pm",
  phone: "+91 70691 47686",
  phoneRaw: "+917069147686",
  whatsapp: "917069147686",
  email: "sales@nik-san.in",
  infoEmail: "info@nik-san.in",
  pipefit: { name: "Nik-San Pipefit Engineering Co.", division: "Pipes & Pipe Fittings", phone: "+91 99255 15809", phoneRaw: "+919925515809", email: "nspec@nik-san.in" },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100085401091377",
    linkedin: "https://www.linkedin.com/company/nik-san-enterprises/",
    instagram: "https://www.instagram.com/p/CwUKremICht/"
  }
};

export const CATEGORIES = [
  { id: "alignment", name: "Pipe Alignment Equipments", short: "Clamps & cradles for line-up and lowering", img: "/img/products/external-clamp.png", points: ["Internal & external line-up clamps", "Lowering cradles for coated pipe"] },
  { id: "leak", name: "Pipe Leak Repair Clamps", short: "Fast, permanent repairs without shutdown", points: ["Live-line repair, often without shutdown", "Split-sleeve & full-encirclement types"], icon: "clamp" },
  { id: "pigs", name: "Pipe Cleaning Pigs", short: "Foam, brush & cup pigs for pipeline integrity", points: ["Foam, brush, cup & disc pigs", "Cleaning, de-watering & gauging"], icon: "pig" },
  { id: "joints", name: "Monolithic Insulating Joints", short: "Cathodic protection isolation", points: ["Isolation for cathodic protection", "Weld-in, factory-tested assemblies"], icon: "joint" },
  { id: "gaskets", name: "Metallic Gaskets", short: "RTJ, spiral wound & pressure seal", img: "/img/products/rtj-gasket.png", points: ["RTJ, spiral wound & pressure seal", "ASME B16.20 / API 6A · 150#–2500#"] },
  { id: "casing", name: "Casing Insulators & End Seals", short: "Carrier pipe support and sealing", points: ["Centre & support carrier pipe", "Pull-on & wrap-around end seals"], icon: "seal" },
  { id: "valves", name: "Industrial Valves", short: "Needle, check & process valves", img: "/img/products/needle-valve.png", points: ["Needle, non-return & process valves", "Threaded, socket weld & flanged"] },
  { id: "strainers", name: "Industrial Strainers", short: "Y-type, basket & T-type strainers", points: ["Y-type, basket & T-type", "Protects pumps, meters & valves"], icon: "strainer" },
  { id: "fittings", name: "Pipes & Pipe Fittings", short: "Elbows, tees, reducers & flanges", points: ["Elbows, tees, reducers & flanges", "CS, SS & alloy steel grades"], icon: "fitting" },
  { id: "pumps", name: "Triplex Plunger Pumps", short: "High-pressure positive displacement", points: ["High-pressure triplex plunger design", "Hydro-test, injection & jetting"], icon: "pump" }
];

const P = "/img/products/";

export const PRODUCTS = [
  {
    id: "internal-clamp", cat: "alignment", name: "Internal Pipe Manual Clamp", img: P + "internal-clamp.png",
    desc: "Manually operated internal line-up clamp that aligns pipe ends from the inside for accurate, consistent root-pass welding on cross-country pipelines.",
    specs: { Application: "Pipeline line-up & welding", Operation: "Manual", Sizes: "On request", Material: "Fabricated alloy steel" }
  },
  {
    id: "external-clamp", cat: "alignment", name: "External Pipe Manual Clamp", img: P + "external-clamp.png",
    desc: "Robust external line-up clamp that holds pipe ends in true alignment during tack and root welding. Quick to fit and remove in the field.",
    specs: { Application: "Pipeline line-up & welding", Operation: "Manual, screw-tightened", Sizes: "On request", Material: "Fabricated alloy steel" }
  },
  {
    id: "lowering-cradle", cat: "alignment", name: "Pipe Lowering Cradle", img: P + "lowering-cradle.png",
    desc: "Roller cradle for lowering coated pipe strings into the trench without damage to the external coating.",
    specs: { Application: "Lowering-in of pipe strings", Rollers: "Coating-safe rollers", Sizes: "On request" }
  },
  {
    id: "rtj-gaskets", cat: "gaskets", name: "RTJ Gaskets", img: P + "rtj-gasket.png",
    desc: "Ring Type Joint gaskets, first developed for the petroleum industry, for high-pressure, high-temperature flanged connections. Supplied in R, RX and BX profiles.",
    specs: {
      Standards: "ASME B16.20 · API 6A",
      Sizes: "½″–24″ for ASME B16.5 · 26″–60″ for ASME B16.47 Series A/B",
      Classes: "150# · 300# · 600# · 900# · 1500# · 2500#",
      "R type": "Oval / octagonal · R11–R105 · up to 6,250 psi",
      "RX type": "Pressure-energised octagonal · RX20–RX215 · up to 15,000 psi",
      "BX type": "API 6BX flanges · BX150–BX303 · 5,000–20,000 psi",
      Materials: "Soft Iron, CS, SS 304/304L, 316/316L, 321, 410, Duplex 2205, Super Duplex 2507, Monel 400, Inconel 600/625/825, Hastelloy",
      Certification: "EN 10204 3.1 MTC on request",
      Dispatch: "Standard sizes within 24–48 hours"
    }
  },
  {
    id: "spiral-wound", cat: "gaskets", name: "Spiral Wound Gaskets", img: P + "spiral-wound-gasket.png",
    desc: "Semi-metallic gaskets of alternating metal windings and soft filler that seal reliably under fluctuating temperature and pressure.",
    specs: { Standard: "ASME B16.20", Classes: "150# – 2500#", Filler: "Graphite / PTFE", Rings: "With inner & outer rings as required" }
  },
  {
    id: "pressure-seal", cat: "gaskets", name: "Pressure Seal Gaskets", img: P + "pressure-seal-gasket.png",
    desc: "Precision-machined rings for pressure-seal bonnet valves, in which internal pressure energises the seal.",
    specs: { Application: "Pressure seal bonnet valves", Materials: "Soft iron, SS, silver-plated, graphite", Sizes: "To drawing" }
  },
  {
    id: "needle-valve", cat: "valves", name: "Needle Valve", img: P + "needle-valve.png",
    desc: "Fine-control valve with a tapered needle stem for accurate flow regulation and isolation on instrumentation and sampling lines.",
    specs: { Application: "Instrumentation & sampling", Ends: "Threaded / socket weld", Materials: "SS 316, CS & alloys" }
  },
  {
    id: "nrv", cat: "valves", name: "Non-Return Valve", img: P + "non-return-valve.png",
    desc: "Check valve that allows flow in one direction only, protecting pumps and equipment from back-flow.",
    specs: { Types: "Swing, lift & dual-plate", Classes: "150# – 2500#", Ends: "Flanged / butt weld" }
  },
  { id: "leak-clamp", cat: "leak", name: "Pipe Leak Repair Clamps", icon: "clamp",
    desc: "Bolted split-sleeve clamps that seal leaks and reinforce damaged sections of a live line, often with no shutdown.",
    specs: { Application: "Live-line leak repair", Types: "Full-encirclement, split sleeve", Sizes: "On request" } },
  { id: "cleaning-pigs", cat: "pigs", name: "Pipe Cleaning Pigs", icon: "pig",
    desc: "Foam, brush, cup and disc pigs for cleaning, de-watering, batching and gauging oil & gas pipelines.",
    specs: { Types: "Foam · Brush · Cup · Disc · Gauging", Application: "Cleaning, de-watering, batching", Sizes: "On request" } },
  { id: "mij", cat: "joints", name: "Monolithic Insulating Joints", icon: "joint",
    desc: "Factory-assembled, weld-in joints that electrically isolate pipeline sections for effective cathodic protection.",
    specs: { Application: "Cathodic protection isolation", Ends: "Butt weld", Classes: "150# – 2500#" } },
  { id: "casing-insulators", cat: "casing", name: "Casing Insulators & End Seals", icon: "seal",
    desc: "Insulating spacers that centre and support carrier pipe inside casings, with end seals that keep water and debris out.",
    specs: { Application: "Road / rail crossings", Material: "HDPE / polymer runners", Seals: "Pull-on & wrap-around" } },
  { id: "strainers", cat: "strainers", name: "Industrial Strainers", icon: "strainer",
    desc: "Y-type, basket and T-type strainers that protect pumps, meters and valves from line debris.",
    specs: { Types: "Y-type · Basket · T-type", Classes: "150# – 2500#", Ends: "Flanged / butt weld" } },
  { id: "pipes-fittings", cat: "fittings", name: "Pipes & Pipe Fittings", icon: "fitting",
    desc: "Seamless and welded pipes with butt-weld and forged fittings (elbows, tees, reducers, caps and flanges). Supplied by Nik-San Pipefit Engineering Co.",
    specs: { Range: "Elbows, tees, reducers, caps, flanges", Materials: "CS, SS, alloy steel", Contact: "nspec@nik-san.in" } },
  { id: "triplex-pump", cat: "pumps", name: "Triplex Plunger Pumps", icon: "pump",
    desc: "High-pressure positive-displacement pumps for hydro-testing, chemical injection and water-jetting duties.",
    specs: { Application: "Hydro-test, injection, jetting", Type: "Triplex reciprocating plunger", Pressure: "High-pressure duty" } }
];

export const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || "";

export const CERTS = [
  { title: "ISO 50001:2018", sub: "Energy Management", img: "/img/certs/iso-50001.jpg" },
  { title: "Import Export Code", sub: "DGFT, Govt. of India", img: "/img/certs/iec.png" },
  { title: "Udyam Registration", sub: "Ministry of MSME", img: "/img/certs/udyam.png" }
];

export const CLIENTS = [
  "ongc.png", "client-1.png", "client-2.png", "client-3.jpg", "client-4.png", "client-5.png", "client-6.png",
  "client-8.webp", "client-9.png", "client-12.webp", "client-13.jpg", "client-14.jpg", "client-15.png", "client-16.png", "client-17.webp"
].map((f) => "/img/clients/" + f);

export const SLIDES = [
  {
    img: "/img/slide-old.jpeg",
    eyebrow: "Welcome to Nik-San Enterprises", label: "Welcome",
    title: ["Leaders in pipeline", "engineering &", "fabrication."],
    accent: 2,
    text: "Manufacturer, exporter and supplier of oil & gas pipeline products, made to ISO 9001:2015.",
    product: "rtj-gaskets"
  },
  {
    img: "/img/about-old-2.jpeg",
    eyebrow: "Pipeline Construction", label: "Construction",
    title: ["Line-up, lower-in,", "weld. Built for", "the right-of-way."],
    accent: 2,
    text: "Internal and external line-up clamps and lowering cradles, built for cross-country pipeline crews.",
    product: "internal-clamp"
  },
  {
    img: "/img/about-1.jpeg",
    eyebrow: "Sealing Solutions", label: "Gaskets",
    title: ["Gaskets that hold", "from 150#", "to 2500#."],
    accent: 2,
    text: "RTJ, spiral wound and pressure seal gaskets to ASME B16.20 and API 6A, in exotic alloys on request.",
    product: "spiral-wound"
  },
  {
    img: "/img/about-2.jpg",
    eyebrow: "Valves & Strainers", label: "Valves",
    title: ["Flow control for", "critical process", "service."],
    accent: 1,
    text: "Needle valves, non-return valves and industrial strainers that protect your plant and pipeline.",
    product: "nrv"
  }
];

export const STATS = [
  { value: 2021, label: "Established in Ahmedabad", icon: "award", plain: true },
  { value: 10, suffix: "", label: "Product Lines", icon: "layers" },
  { value: 15, suffix: "+", label: "Industrial Clients", icon: "users" },
  { value: 2500, suffix: "#", label: "Max. Pressure Class", icon: "gauge" }
];

export const ADVANTAGES = [
  { icon: "shield", t: "ISO 9001:2015 quality", d: "Manufactured and supplied under a certified quality management system." },
  { icon: "doc", t: "Full traceability", d: "EN 10204 3.1 material test certificates available on request." },
  { icon: "truck", t: "Fast dispatch", d: "Ready stock of standard sizes, most dispatched within 24 to 48 hours." },
  { icon: "layers", t: "Wide material range", d: "CS, SS, Duplex, Super Duplex, Inconel, Monel & Hastelloy." },
  { icon: "cog", t: "Custom engineering", d: "Manufactured to your drawing, size, pressure class and material." },
  { icon: "tag", t: "Competitive pricing", d: "Direct-from-manufacturer pricing for one-off orders and project supply alike." }
];

export const INDUSTRIES = [
  { t: "Oil & Gas", img: "/img/about-1.jpeg" },
  { t: "Cross-Country Pipelines", img: "/img/about-old-2.jpeg" },
  { t: "City Gas Distribution", img: "/img/slide-old.jpeg" },
  { t: "Process & Chemical Plants", img: "/img/about-2.jpg" },
  { t: "Refineries & Petrochemicals", icon: "flame" },
  { t: "Power & Utilities", icon: "bolt" },
  { t: "Water & Infrastructure", icon: "drop" },
  { t: "Fertiliser & Steel Plants", icon: "factory" }
];
