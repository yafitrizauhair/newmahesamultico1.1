import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Globe2, Menu, X,
  PackageCheck, Search, Handshake, ClipboardList, Truck, Mail,
  MapPin, Instagram, Linkedin, ChevronDown, Leaf, Boxes, Send,
} from "lucide-react";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Products", "products"],
  ["Services", "services"], ["Process", "process"],
  ["Partnership", "partnership"], ["Contact", "contact"],
];

const products = [
  { no: "01", title: "Natural Fibre Bags", desc: "Handcrafted bags made from natural and woven materials." },
  { no: "02", title: "Handmade Crochet", desc: "Crochet accessories with distinctive designs and details." },
  { no: "03", title: "Indonesian Heritage Crafts", desc: "Craft products inspired by Indonesia's rich cultural heritage." },
  { no: "04", title: "Textile & Handmade", desc: "Selected textile-based and handmade products from local producers." },
];

const services = [
  { icon: Search, title: "Product Sourcing", desc: "Identifying products and manufacturers according to buyer requirements." },
  { icon: Handshake, title: "Supplier Identification", desc: "Connecting with suitable manufacturers and coordinating business requirements." },
  { icon: PackageCheck, title: "Product Development", desc: "Facilitating product specifications, customization, and sample discussions." },
  { icon: ClipboardList, title: "Order Management", desc: "Coordinating orders, production schedules, and partner communication." },
  { icon: Truck, title: "Export & Logistics", desc: "Facilitating shipment arrangements with relevant logistics partners." },
  { icon: Globe2, title: "Market Development", desc: "Building connections between Indonesian producers and international buyers." },
];

const steps = [
  ["01", "Understand requirements", "We learn about buyer needs, product specifications, and target market requirements."],
  ["02", "Source products & suppliers", "We identify suitable products and potential manufacturing partners."],
  ["03", "Evaluate & quote", "We coordinate product details, samples, specifications, and commercial offers."],
  ["04", "Coordinate the order", "We facilitate communication throughout the order and production process."],
  ["05", "Coordinate shipment", "We coordinate shipment arrangements with relevant logistics partners."],
];

function Reveal({ children, className = "", delay = 0 }) {
  return <div className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }}>{children}</div>;
}

function SectionIntro({ eyebrow, title, text, light = false }) {
  return <Reveal className={`section-intro ${light ? "light" : ""}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </Reveal>;
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [form, setForm] = useState({ type: "International Buyer", name: "", company: "", country: "", email: "", requirement: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const revealEls = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? window.scrollY / max * 100 : 0}%`);
    };
    window.addEventListener("scroll", progress, { passive: true });
    progress();
    return () => { revealObserver.disconnect(); sectionObserver.disconnect(); window.removeEventListener("scroll", progress); };
  }, []);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submitInquiry = (event) => {
    event.preventDefault();
    // Add the verified business email here before publishing the inquiry form.
    const businessEmail = "";
    if (!businessEmail) {
      setSent(true);
      return;
    }
    const subject = encodeURIComponent(`Website inquiry — ${form.type}`);
    const body = encodeURIComponent(`Inquiry type: ${form.type}\nName: ${form.name}\nCompany: ${form.company}\nCountry: ${form.country}\nEmail: ${form.email}\nProduct / Requirement: ${form.requirement}\n\n${form.message}`);
    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  };

  return <>
    <div className="scroll-progress" aria-hidden="true" />
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">M</span><span className="brand-name">MAHESA <b>MULTICO</b><small>INDONESIAN SOURCING & TRADE</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, id]) => <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's Talk <ArrowUpRight size={15} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>

    <main>
      <section id="home" className="hero-section">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <Reveal><span className="hero-kicker"><span /> INDONESIAN ORIGIN. GLOBAL OPPORTUNITIES.</span></Reveal>
          <Reveal delay={100}><h1>Connecting Indonesian<br /><em>Craftsmanship</em> to<br />Global Markets.</h1></Reveal>
          <Reveal delay={200}><p>We connect international buyers with Indonesian manufacturers through integrated sourcing and trade management.</p></Reveal>
          <Reveal delay={300} className="hero-actions">
            <a className="btn btn-primary" href="#products">Explore Our Products <ArrowUpRight size={17} /></a>
            <a className="btn btn-outline-light" href="#partnership">Become Our Partner <ArrowRight size={16} /></a>
          </Reveal>
          <Reveal delay={400} className="hero-footnote"><span>01 / 07</span><span className="hero-line" /><span>DISCOVER THE MAHESA APPROACH</span></Reveal>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll to About"><ArrowDown size={17} /></a>
        <div className="hero-side-label">MADE IN INDONESIA <span>✳</span> SOURCED WITH PURPOSE</div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="wrap about-grid">
          <Reveal className="about-visual">
            <div className="about-image" />
            <div className="image-caption"><span>INDONESIAN CRAFT</span><span>LOCAL KNOWLEDGE · GLOBAL REACH</span></div>
            <div className="about-stamp"><Leaf size={22} /><span>ROOTED IN<br />INDONESIA</span></div>
          </Reveal>
          <div className="about-copy">
            <SectionIntro eyebrow="01 — ABOUT MAHESA" title={<>More Than Sourcing.<br /><em>Building Trade Connections.</em></>} text="MAHESA MULTICO is an Indonesian trading company with an integrated sourcing management approach, focused on connecting local manufacturers and artisans with international buyers." />
            <Reveal><p className="body-copy">We work to identify suitable products, coordinate manufacturing partnerships, and facilitate trade processes that support business growth. By combining local product knowledge with market-oriented business coordination, we aim to create opportunities for Indonesian products to reach a wider global market.</p>
              <div className="business-model"><span className="model-icon"><Globe2 size={21} /></span><div><small>OUR BUSINESS MODEL</small><strong>Trading Company with Integrated Sourcing Management.</strong></div></div>
              <a href="#services" className="text-link">Discover what we do <ArrowUpRight size={17} /></a>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="products" className="products-section section-pad">
        <div className="wrap">
          <div className="products-heading"><SectionIntro eyebrow="02 — OUR PRODUCTS" title={<>Discover Indonesian<br /><em>Craftsmanship.</em></>} text="A considered selection of Indonesian-made products, shaped by material, creativity, and local skill." />
            <Reveal><p className="side-note">From natural fibres to handmade details, we help identify products and manufacturers based on your requirements.</p></Reveal>
          </div>
          <div className="product-grid">
            {products.map((item, index) => <Reveal key={item.no} delay={index * 90} className="product-card">
              <div className={`product-image product-image-${index + 1}`}><span className="product-number">{item.no}</span><span className="product-arrow"><ArrowUpRight size={20} /></span></div>
              <div className="product-info"><h3>{item.title}</h3><p>{item.desc}</p><a href="#contact" onClick={() => setForm((old) => ({ ...old, requirement: item.title }))}>Product inquiry <ArrowRight size={15} /></a></div>
            </Reveal>)}
          </div>
          <Reveal className="products-note"><span>MADE BY LOCAL HANDS</span><span className="note-rule" /><span>SELECTED WITH CARE</span></Reveal>
        </div>
      </section>

      <section id="services" className="services-section section-pad">
        <div className="wrap">
          <SectionIntro eyebrow="03 — OUR SERVICES" title={<>One Partner. A More<br /><em>Connected Process.</em></>} text="From finding the right product to coordinating the trade process, we help bring each part together." />
          <div className="services-grid">
            {services.map(({ icon: Icon, title, desc }, index) => <Reveal key={title} delay={(index % 3) * 90} className="service-card"><span className="service-icon"><Icon size={23} strokeWidth={1.5} /></span><span className="service-index">0{index + 1}</span><h3>{title}</h3><p>{desc}</p><span className="service-bottom"><ArrowUpRight size={17} /></span></Reveal>)}
          </div>
          <Reveal className="service-disclaimer"><span>*</span> Services involving manufacturing, export, and logistics are coordinated with relevant producers and third-party partners where applicable.</Reveal>
        </div>
      </section>

      <section id="process" className="process-section section-pad">
        <div className="wrap process-layout">
          <div className="process-intro"><SectionIntro eyebrow="04 — HOW WE WORK" title={<>A Structured Approach<br />to <em>Sourcing & Trade.</em></>} text="A clear, coordinated journey designed to make sourcing conversations easier to navigate." /><Reveal><a href="#contact" className="btn btn-dark">Start a Conversation <ArrowUpRight size={16} /></a></Reveal></div>
          <div className="process-list">{steps.map(([number, title, desc], index) => <Reveal key={number} delay={index * 80} className="process-step"><span className="step-number">{number}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="step-arrow" size={19} /></Reveal>)}</div>
        </div>
      </section>

      <section id="partnership" className="partnership-section section-pad">
        <div className="wrap"><SectionIntro eyebrow="05 — PARTNERSHIP OPPORTUNITIES" title={<>Good Trade Starts<br />with <em>Good Connections.</em></>} text="Whether you are sourcing Indonesian products or looking to reach new markets, let's explore how we can work together." light />
          <div className="partner-grid">
            <Reveal className="partner-card buyer-card"><span className="partner-label">FOR INTERNATIONAL BUYERS</span><Globe2 className="partner-icon" size={30} /><h3>Looking for Indonesian products and manufacturing partners?</h3><p>Tell us what you need, and let's explore suitable sourcing opportunities together.</p><ul><li><Check size={15} /> Product sourcing</li><li><Check size={15} /> Manufacturer connections</li><li><Check size={15} /> Product customization coordination</li><li><Check size={15} /> Order and shipment coordination</li></ul><a href="#contact" className="partner-link">Contact for Sourcing <ArrowUpRight size={17} /></a></Reveal>
            <Reveal delay={130} className="partner-card maker-card"><span className="partner-label">FOR MANUFACTURERS & ARTISANS</span><Handshake className="partner-icon" size={30} /><h3>Are you an Indonesian manufacturer or artisan?</h3><p>We welcome opportunities to develop collaborative business partnerships and connect local products with wider markets.</p><ul><li><Check size={15} /> Market development opportunities</li><li><Check size={15} /> Product promotion</li><li><Check size={15} /> Buyer connections</li><li><Check size={15} /> Commercial coordination</li></ul><a href="#contact" className="partner-link">Become a Partner <ArrowUpRight size={17} /></a></Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <div className="wrap contact-layout">
          <div className="contact-copy"><SectionIntro eyebrow="06 — CONTACT US" title={<>Let's Start a<br /><em>Business Conversation.</em></>} text="Whether you are looking for Indonesian products or seeking international market opportunities, we would be glad to hear from you." />
            <Reveal className="contact-details"><div><MapPin size={19} /><span><small>LOCATION</small><strong>Indonesia</strong></span></div><div><Mail size={19} /><span><small>EMAIL</small><strong>Business email to be confirmed</strong></span></div><div><Globe2 size={19} /><span><small>BUSINESS ENQUIRIES</small><strong>International Buyers · Manufacturers · Partners</strong></span></div></Reveal>
          </div>
          <Reveal className="inquiry-panel"><div className="form-heading"><span>GET IN TOUCH</span><h3>Tell us what you're looking for.</h3><p>Share a few details and start a conversation with our team.</p></div>
            <form onSubmit={submitInquiry}>
              <label>Inquiry type<select name="type" value={form.type} onChange={update}><option>International Buyer</option><option>Manufacturer / Supplier</option><option>Business Partner</option><option>General Inquiry</option></select></label>
              <div className="form-row"><label>Full name<input required name="name" value={form.name} onChange={update} placeholder="Your name" /></label><label>Company name<input name="company" value={form.company} onChange={update} placeholder="Company (optional)" /></label></div>
              <div className="form-row"><label>Country<input required name="country" value={form.country} onChange={update} placeholder="Your country" /></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" /></label></div>
              <label>Product / requirement<input name="requirement" value={form.requirement} onChange={update} placeholder="What are you looking for?" /></label>
              <label>Message<textarea required name="message" value={form.message} onChange={update} placeholder="Tell us a little about your inquiry..." rows="4" /></label>
              <button className="btn btn-dark submit-btn" type="submit">Send Inquiry <Send size={16} /></button>
              {sent && <p className="form-notice" role="status">Thank you. The inquiry form is ready; the company email address must be configured by the website administrator before messages can be sent.</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </main>

    <footer className="site-footer"><div className="wrap footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">M</span><span className="brand-name">MAHESA <b>MULTICO</b><small>INDONESIAN SOURCING & TRADE</small></span></a><p>Connecting Indonesian craftsmanship<br />to global markets.</p><a className="footer-top-link" href="#home">BACK TO TOP <ArrowUpRight size={16} /></a></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} MAHESA MULTICO. ALL RIGHTS RESERVED.</span><span>INDONESIAN ORIGIN · GLOBAL OPPORTUNITIES</span></div></footer>
  </>;
}
