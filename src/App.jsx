import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CarFront,
  Check,
  Clock3,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Wrench,
  X,
} from 'lucide-react';

const services = [
  { number: '01', icon: SprayCan, title: 'Spray painting', copy: 'Professional spray painting with careful preparation, colour matching and a clean final finish.', tag: 'Colour match finish' },
  { number: '02', icon: CarFront, title: 'Panel beating', copy: 'Expert panel beating to straighten, restore and align body panels until the lines read right again.', tag: 'Structural precision' },
  { number: '03', icon: Sparkles, title: 'Glazing & polishing', copy: 'Bring clarity and depth back to tired surfaces with glazing, polishing and final-detail care.', tag: 'Finish restoration' },
  { number: '04', icon: Wrench, title: 'Headlamp replacement', copy: 'Replace damaged or tired lamps and complete the front-end details your vehicle needs.', tag: 'Road-ready detail' },
  { number: '05', icon: ShieldCheck, title: 'Lights & touch-ups', copy: 'Small refinements that make a visible difference, from light glazing to precision touch-ups.', tag: 'Detail-led repair' },
  { number: '06', icon: SprayCan, title: 'Resprays & dents', copy: 'Resprays, scratch repair and dent removal for a cleaner, more confident return to the road.', tag: 'Complete refresh' },
];

const highlights = [
  { id: 'precision', eyebrow: '01 / Damage assessment', title: 'Start with the real picture.', copy: 'We look closely at the impact, the alignment and the work required before we promise a finish.', className: 'highlight-gold', metric: '01', image: 'work/damage-assessment.jpg' },
  { id: 'colour', eyebrow: '02 / Repair in progress', title: 'Craft happens in stages.', copy: 'From preparation through panel work and paint, every stage is part of getting the final result right.', className: 'highlight-red', metric: '02', image: 'work/repair-in-progress.jpg' },
  { id: 'handover', eyebrow: '03 / Finished handover', title: 'Ready for the road again.', copy: 'A final quality walk, a clean handover and the confidence that it was done properly.', className: 'highlight-steel', metric: '03', image: 'work/finished-handover.jpg' },
];

const galleryImages = [
  ['IMG-20261206-WA0030.jpg', 'Vehicle repair workshop'],
  ['IMG-20261206-WA0034.jpg', 'Panel repair in progress'],
  ['IMG-20261206-WA0035.jpg', 'Vehicle exterior inspection'],
  ['IMG-20261206-WA0036.jpg', 'Preparation inside the workshop'],
  ['IMG-20261206-WA0045.jpg', 'Workshop vehicle preparation'],
  ['IMG-20261206-WA0046.jpg', 'Paint preparation detail'],
  ['IMG-20261206-WA0049.jpg', 'Bodywork in progress'],
  ['IMG-20261206-WA0062.jpg', 'Front-end repair stage'],
  ['IMG-20261206-WA0063.jpg', 'Masked vehicle preparation'],
  ['IMG-20261206-WA0065.jpg', 'Blue vehicle repair'],
  ['IMG-20261206-WA0066.jpg', 'Rear bodywork stage'],
  ['IMG-20261206-WA0068.jpg', 'Accident damage assessment'],
  ['IMG-20261206-WA0070.jpg', 'Vehicle restoration work'],
  ['IMG-20261206-WA0071.jpg', 'Side panel repair'],
  ['IMG-20261206-WA0074.jpg', 'Finished vehicle handover'],
  ['IMG-20261206-WA0078.jpg', 'Workshop vehicle detail'],
  ['IMG-20261206-WA0079.jpg', 'Rear repair stage'],
  ['IMG-20261206-WA0080.jpg', 'Refinishing inspection'],
];

const contactModes = [
  { id: 'call', label: 'Phone', icon: Phone, note: 'Talk through the damage' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, note: 'Send photos quickly' },
  { id: 'email', label: 'Email', icon: Mail, note: 'Share the full brief' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [contactMode, setContactMode] = useState('whatsapp');
  const [formSent, setFormSent] = useState(false);
  const active = highlights[activeHighlight];
  const assetBase = './';

  const scrollToQuote = (mode = 'whatsapp') => {
    setContactMode(mode);
    setMenuOpen(false);
    document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormSent(true);
    window.setTimeout(() => setFormSent(false), 6000);
  };

  return (
    <div className="site-shell">
      <div className="topline"><div className="topline-inner"><span className="topline-ticker"><span className="ticker-copy"><span className="status-dot" /> Precision bodywork. Properly finished.</span><span className="ticker-copy"><span className="status-dot" /> Precision bodywork. Properly finished.</span></span><span className="topline-right">Serving drivers who care about the details <ArrowUpRight size={13} /></span></div></div>

      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Ushe Panel Beaters home"><img className="header-logo" src={`${assetBase}ushe-logo.png`} alt="Ushe Panel Beaters" /></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#standard" onClick={() => setMenuOpen(false)}>Our standard</a><a href="#proof" onClick={() => setMenuOpen(false)}>Work highlights</a><a href="#quote" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="header-cta" onClick={() => scrollToQuote('whatsapp')}>Request a quote <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <span className="menu-lines"><i /><i /></span>}</button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grid" /><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-content page-width">
            <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /><span>Panel beating · refinishing · restoration</span></div><h1>Bodywork,<br /><em>finished</em><br />like it matters.</h1><p className="hero-intro">Accident repairs and premium refinishing for drivers who want the repair to feel invisible — and the result to feel unmistakably right.</p><div className="hero-actions"><button className="button button-gold" onClick={() => scrollToQuote('whatsapp')}>Start your quote <ArrowUpRight size={17} /></button><a className="text-link" href="#services">Explore our work <ArrowDownRight size={17} /></a></div><div className="hero-trust"><div className="avatar-stack"><span>U</span><span>P</span><span>B</span></div><span>Careful hands.<br /><strong>Clear communication.</strong></span></div></div>
            <div className="hero-art" aria-hidden="true"><div className="logo-frame hero-detail"><div className="logo-glow" /><div className="detail-car"><span /><span /></div><div className="detail-label">PRECISION / 001</div><div className="frame-corner corner-tl" /><div className="frame-corner corner-br" /></div><div className="hero-art-note"><span>01</span><span>Precision<br />starts here.</span></div></div>
          </div>
          <div className="hero-footer page-width"><div className="scroll-cue"><span className="scroll-wheel" /> Scroll to inspect</div><div className="hero-side-note">Refinish / Repair / Restore</div></div>
        </section>

        <section className="marquee-band" aria-label="Ushe services"><div className="marquee-track"><div className="marquee-sequence" aria-hidden="true"><span>RESTORE THE SHAPE</span><i>✦</i><span>RESPECT THE DETAIL</span><i>✦</i><span>SPRAY PAINTING</span><i>✦</i><span>PANEL BEATING</span><i>✦</i><span>GLAZING &amp; POLISHING</span><i>✦</i><span>HEADLAMP REPLACEMENT</span><i>✦</i><span>LIGHTS &amp; TOUCH-UPS</span><i>✦</i><span>RESPRAYS &amp; DENT REPAIR</span><i>✦</i></div><div className="marquee-sequence" aria-hidden="true"><span>RESTORE THE SHAPE</span><i>✦</i><span>RESPECT THE DETAIL</span><i>✦</i><span>SPRAY PAINTING</span><i>✦</i><span>PANEL BEATING</span><i>✦</i><span>GLAZING &amp; POLISHING</span><i>✦</i><span>HEADLAMP REPLACEMENT</span><i>✦</i><span>LIGHTS &amp; TOUCH-UPS</span><i>✦</i><span>RESPRAYS &amp; DENT REPAIR</span><i>✦</i></div></div></section>

        <section className="intro-section page-width" id="standard"><div className="section-kicker">Our standard <span>—</span> 001</div><div className="intro-layout"><h2>Good enough is not<br /><span>the brief.</span></h2><div className="intro-copy"><p className="large-copy">A repair can be technically complete and still feel unfinished. We work differently: measure twice, refine the details and hand the car back with a finish you can feel proud of.</p><div className="intro-points"><div><span className="point-index">A</span><p><strong>Clear from day one</strong><br />Straight answers, careful assessment and no mystery in the process.</p></div><div><span className="point-index">B</span><p><strong>Considered at every stage</strong><br />We treat alignment, texture and colour as part of the same job.</p></div></div></div></div><div className="stat-row"><div><strong>01</strong><span>careful<br />assessment</span></div><div><strong>02</strong><span>detail-led<br />repair</span></div><div><strong>03</strong><span>confident<br />handover</span></div><div className="stat-note">The Ushe difference is<br /><em>in the details.</em></div></div></section>

        <section className="services-section" id="services"><div className="page-width"><div className="section-heading-row"><div><div className="section-kicker light">What we do <span>—</span> 002</div><h2>Repair, refined.</h2></div><p>From first impact to final polish, our work is built around bringing your vehicle back to its best shape.</p></div><div className="services-grid">{services.map(({ number, icon: Icon, title, copy, tag }) => <article className="service-card" key={title}><div className="service-top"><span>{number}</span><Icon size={22} strokeWidth={1.4} /></div><div className="service-bottom"><h3>{title}</h3><p>{copy}</p><span className="service-tag">{tag}</span></div><ArrowUpRight className="service-arrow" size={21} /></article>)}</div></div></section>

        <section className="proof-section page-width" id="proof"><div className="section-kicker">Work highlights <span>—</span> 003</div><div className="proof-heading"><h2>Proof lives<br /><span>in the finish.</span></h2><p>Real vehicles, real workshop stages. See the work for yourself.</p></div><div className="highlight-tabs" role="tablist" aria-label="Work highlight selector">{highlights.map((item, index) => <button key={item.id} className={index === activeHighlight ? 'active' : ''} onClick={() => setActiveHighlight(index)}>{item.eyebrow}</button>)}</div><div className={`highlight-card ${active.className}`}><div className="highlight-visual"><img className="highlight-photo" src={`${assetBase}${active.image}`} alt={active.eyebrow} /><div className="visual-overlay" /><div className="visual-label">USHE / {active.metric}</div></div><div className="highlight-copy"><div className="highlight-number">{active.metric} <span>/ 03</span></div><div><div className="eyebrow small"><span className="eyebrow-line" /> {active.eyebrow}</div><h3>{active.title}</h3><p>{active.copy}</p><button className="inline-arrow" onClick={() => scrollToQuote('whatsapp')}>Talk through your repair <ArrowUpRight size={16} /></button></div></div></div></section>

        <section className="gallery-section page-width" id="gallery"><div className="section-kicker">Full workshop gallery <span>—</span> 004</div><div className="gallery-heading"><h2>Every job<br /><span>has a story.</span></h2><p>All the work-in-progress and vehicle photos from the workshop, captured as the repairs take shape.</p></div><div className="gallery-grid">{galleryImages.map(([file, alt], index) => <figure className={`gallery-item gallery-item-${(index % 6) + 1}`} key={file}><img loading="lazy" src={`${assetBase}work/gallery/${file}`} alt={alt} /><figcaption><span>{String(index + 1).padStart(2, '0')}</span>{alt}</figcaption></figure>)}</div></section>

        <section className="process-section"><div className="page-width process-layout"><div className="process-intro"><div className="section-kicker light">The Ushe way <span>—</span> 004</div><h2>From impact<br /><span>to immaculate.</span></h2><p>Every job has a rhythm. We keep yours moving while keeping the standard high.</p><button className="button button-outline" onClick={() => scrollToQuote('call')}>Ask us anything <ArrowUpRight size={17} /></button></div><div className="process-steps"><div className="process-step"><span>01</span><div><h3>Assess</h3><p>We look past the obvious damage, explain what needs doing and set a clear path forward.</p></div><Check size={18} /></div><div className="process-step"><span>02</span><div><h3>Restore</h3><p>Our team brings back the structure, surface and details that make the vehicle feel right again.</p></div><Check size={18} /></div><div className="process-step"><span>03</span><div><h3>Refine</h3><p>Colour, texture, panel gaps and finish are checked before we call the job complete.</p></div><Check size={18} /></div><div className="process-step"><span>04</span><div><h3>Return</h3><p>You get a clean handover, a straight answer and the confidence to get back on the road.</p></div><Check size={18} /></div></div></div></section>

        <section className="quote-section page-width" id="quote"><div className="quote-panel"><div className="quote-copy"><div className="section-kicker light">Start a conversation <span>—</span> 005</div><h2>Let’s get your<br /><span>car right again.</span></h2><p>Send us a few details and we’ll help you understand the next best step. If you have photos, bring them along.</p><div className="quote-promise"><Clock3 size={18} /><span>We keep the first conversation<br /><strong>simple, human and useful.</strong></span></div></div><form className="quote-form" onSubmit={handleSubmit}><div className="form-label">How would you like to start?</div><div className="contact-mode-row">{contactModes.map(({ id, label, icon: Icon, note }) => <button type="button" key={id} className={contactMode === id ? 'contact-mode active' : 'contact-mode'} onClick={() => setContactMode(id)}><Icon size={17} /><span><strong>{label}</strong><small>{note}</small></span></button>)}</div><div className="form-grid"><label><span>Your name</span><input required placeholder="Full name" /></label><label><span>Phone number</span><input required type="tel" placeholder="Best number to reach you" /></label></div><label><span>What do you need help with?</span><select defaultValue=""><option value="" disabled>Select a service</option><option>Panel beating</option><option>Accident repair</option><option>Spray painting</option><option>Dent removal</option><option>Not sure yet</option></select></label><label><span>Tell us a little more <em>(optional)</em></span><textarea rows="3" placeholder="A quick note about the vehicle or damage..." /></label><button className="button button-gold form-submit" type="submit">Send enquiry <ArrowUpRight size={17} /></button>{formSent && <div className="form-success"><Check size={16} /> Thanks — your enquiry is ready for the workshop team.</div>}</form></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-main"><a className="brand-lockup footer-brand" href="#top"><img className="footer-logo" src={`${assetBase}ushe-logo.png`} alt="Ushe Panel Beaters" /></a><div className="footer-statement">The right repair<br /><em>feels invisible.</em></div><div className="footer-contact"><span>Start with a conversation</span><button onClick={() => scrollToQuote('whatsapp')}>Request a quote <ArrowUpRight size={15} /></button></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Ushe Panel Beaters</span><span>Panel beating · Refinishing · Restoration</span><span>Built with care</span></div></footer>
      <button className="floating-quote" onClick={() => scrollToQuote('whatsapp')} aria-label="Request a quote"><Sparkles size={17} /><span>Quote</span></button>
    </div>
  );
}

export default App;
