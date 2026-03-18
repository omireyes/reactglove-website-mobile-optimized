import { useState, useEffect } from 'react';
import reactGloveBg from './assets/hero-bg.png';
import nasaLogo from './assets/nasa.png';
import jacobsLogo from './assets/jacobs.png';
import jhuLogo from './assets/jhu.png';
import goreLogo from './assets/gore.png';
import cad1 from './assets/cad1.png';
import cad2 from './assets/cad2.png';
import cad3 from './assets/cad3.png';
import cad4 from './assets/cad4.png';

// Team photos — add omar.png, saheb.png, mihir.png, munawar.png, aryan.png to src/assets/ to activate
const teamPhotos = import.meta.glob('./assets/{omar,saheb,mihir,munawar,aryan}.png', { eager: true, import: 'default' });
const omarImg = teamPhotos['./assets/omar.png'] ?? null;
const sahebImg = teamPhotos['./assets/saheb.png'] ?? null;
const mihirImg = teamPhotos['./assets/mihir.png'] ?? null;
const munawarImg = teamPhotos['./assets/munawar.png'] ?? null;
const aryanImg = teamPhotos['./assets/aryan.png'] ?? null;

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Renderings', href: '#renderings' },
  { label: 'Team', href: '#team' },
];

const TEAM = [
  { name: 'Omar Reyes', role: 'Co-Founder & Lead Product Officer', initials: 'OR', photo: omarImg, linkedin: 'https://www.linkedin.com/in/omarreyes7/', school: 'Student at Johns Hopkins University' },
  { name: 'Saheb Nibber', role: 'Co-Founder & Lead Financial Officer', initials: 'SN', photo: sahebImg, linkedin: 'https://www.linkedin.com/in/saheb-nibber/', school: 'Student at the University of Michigan - Ross School of Business' },
  { name: 'Mihir Relan', role: 'Co-Founder & Lead Medical Researcher', initials: 'MR', photo: mihirImg, linkedin: 'https://www.linkedin.com/in/mihir-relan', school: 'Student at Johns Hopkins University' },
  { name: 'Munawar Ali', role: 'Business Analyst', initials: 'MA', photo: munawarImg, linkedin: 'https://www.linkedin.com/in/munawar-ali-aa512a297/', school: 'Student at Lawrence E. Elkins High School' },
  { name: 'Aryan Dhanani', role: 'Business Analyst', initials: 'AD', photo: aryanImg, linkedin: 'https://www.linkedin.com/in/aryan-dhanani-4bb2b9292/', school: 'Student at Northeastern University' },
];

const SPONSORS = [
  { name: 'NASA', logo: nasaLogo },
  { name: 'Jacobs', logo: jacobsLogo },
  { name: 'Johns Hopkins', logo: jhuLogo },
  { name: 'GORE', logo: goreLogo }
];

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled || mobileOpen ? 'rgba(255,255,255,0.97)' : 'transparent',
      backdropFilter: scrolled || mobileOpen ? 'blur(12px)' : 'none',
      borderBottom: scrolled || mobileOpen ? '1px solid #e2e8f0' : '1px solid transparent',
      transition: 'all 0.2s ease',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 32, justifyContent: 'space-between' }}>
        <a href="#home" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: scrolled || mobileOpen ? '#0f172a' : '#fff', letterSpacing: '-0.5px' }}>
            React<span style={{ color: scrolled || mobileOpen ? '#0D9488' : '#2dd4bf' }}>Glove</span>
          </span>
        </a>
        <div className="desktop-nav-links" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} style={{ textDecoration: 'none', color: scrolled ? '#64748b' : '#cbd5e1', fontSize: 15, fontWeight: 500 }}
              onMouseEnter={e => (e.target.style.color = scrolled ? '#0D9488' : '#fff')}
              onMouseLeave={e => (e.target.style.color = scrolled ? '#64748b' : '#cbd5e1')}>
              {link.label}
            </a>
          ))}
          <a href="#contact" style={{ background: scrolled ? '#0D9488' : '#2dd4bf', color: scrolled ? '#fff' : '#0f172a', padding: '9px 20px', borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 600 }}
            onMouseEnter={e => (e.target.style.background = scrolled ? '#0f766e' : '#14b8a6')}
            onMouseLeave={e => (e.target.style.background = scrolled ? '#0D9488' : '#2dd4bf')}>
            Get Involved
          </a>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} style={{ color: scrolled || mobileOpen ? '#0f172a' : '#fff' }}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none' }}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', marginTop: 12, background: '#0D9488', color: '#fff', padding: '12px', borderRadius: 8, textAlign: 'center' }}>
          Get Involved
        </a>
      </div>
    </nav>
  );
}

/* ── Hero ── */
function HeroSection() {
  return (
    <section id="home" style={{ 
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 24px 40px', 
      textAlign: 'center',
      overflow: 'hidden'
    }}>
      {/* Background Image */}
      <img 
        src={reactGloveBg} 
        alt="Background" 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -2
        }} 
      />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(15,23,42,0.5), rgba(15,23,42,0.8))',
        zIndex: -1
      }} />

      <div style={{ maxWidth: 900, position: 'relative', zIndex: 1, textShadow: '0 4px 12px rgba(0,0,0,0.6)' }}>
        <h1 style={{ fontSize: 'clamp(48px, 7vw, 76px)', fontWeight: 800, color: '#fff', lineHeight: 1.05, letterSpacing: '-3px', margin: '0 0 20px' }}>
          React<span style={{ color: '#2dd4bf' }}>Glove</span>
        </h1>
        <p style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 600, color: '#e2e8f0', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
          A new solution to an old problem.
        </p>
        <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: '#cbd5e1', margin: '0 0 44px', lineHeight: 1.6 }}>
          Reacting to Parkinson's disease, one tremor at a time.
        </p>

        <div className="hero-buttons" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#about" style={{ background: '#2dd4bf', color: '#0f172a', padding: '14px 36px', borderRadius: 10, textDecoration: 'none', fontSize: 16, fontWeight: 600, border: '2px solid transparent', textShadow: 'none', boxSizing: 'border-box' }}
            onMouseEnter={e => (e.target.style.background = '#14b8a6')}
            onMouseLeave={e => (e.target.style.background = '#2dd4bf')}>
            Learn More
          </a>
          <a href="#contact" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#fff', padding: '14px 36px', borderRadius: 10, textDecoration: 'none', fontSize: 16, fontWeight: 600, border: '2px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)', boxSizing: 'border-box' }}
            onMouseEnter={e => { e.target.style.background = 'rgba(255, 255, 255, 0.15)'; e.target.style.borderColor = 'rgba(255,255,255,0.5)'; }}
            onMouseLeave={e => { e.target.style.background = 'rgba(255, 255, 255, 0.05)'; e.target.style.borderColor = 'rgba(255,255,255,0.3)'; }}>
            Get Involved
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function AboutSection() {
  const cards = [
    {
      icon: (
        <svg width="24" height="24" fill="none" stroke="#0D9488" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'SMART & INNOVATIVE',
      body: 'Introducing the ReactGlove — a revolutionary glove that tackles hand tremors in individuals with neuromuscular degenerative conditions. Equipped with embedded accelerometers, it detects and identifies movements and utilizes reaction wheels to counteract tremors, shakes, and instability. This SMART glove is designed to provide relief and improve quality of life.',
    },
    {
      icon: (
        <svg width="24" height="24" fill="none" stroke="#0D9488" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'LOW COST & AFFORDABLE',
      body: 'We have created the most cost-effective glove available on the market by utilizing high-quality materials at a low price. Our materials are environmentally friendly, making our product completely sustainable and accessible to those who need it most.',
    },
    {
      icon: (
        <svg width="24" height="24" fill="none" stroke="#0D9488" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'PATIENT-CENTERED DESIGN',
      body: 'Every design decision prioritizes comfort, ease of use, and effectiveness for daily activities. We consulted with medical professionals and patients throughout our design process to ensure the glove truly serves those who need it.',
    },
  ];

  return (
    <section id="about" style={{ padding: '80px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ color: '#0D9488', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>About ReactGlove</span>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 800, color: '#0f172a', margin: '12px 0 0', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
            Designed for people who need it most.
          </h2>
        </div>
        <div className="about-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
          {cards.map(card => (
            <div key={card.title} style={{ background: '#fff', borderRadius: 16, padding: 40, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', textAlign: 'center' }}>
              <div style={{ width: 48, height: 48, background: '#f0fdfa', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: '0 0 12px', letterSpacing: '0.02em' }}>{card.title}</h3>
              <p style={{ color: '#64748b', lineHeight: 1.75, fontSize: 15 }}>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Renderings ── */
function RenderingsSection() {
  return (
    <section id="renderings" style={{ padding: '80px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ color: '#0D9488', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Renderings</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#0f172a', margin: '12px 0 12px', letterSpacing: '-1.5px', lineHeight: 1.1 }}>CAD Models</h2>
          <p style={{ color: '#64748b', fontSize: 16, marginBottom: 32 }}>In SketchUp, our team created what our final product will look like.</p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24, marginBottom: 36 }}>
            {[cad1, cad2, cad3].map((cadImg, i) => (
              <div key={i} style={{
                background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 14,
                flex: '1 1 400px', maxWidth: 700,
                aspectRatio: '16/9', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
              }}>
                <img src={cadImg} alt={`3D CAD Rendering ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
          <a href="#contact" style={{ display: 'inline-block', background: '#0D9488', color: '#fff', padding: '13px 30px', borderRadius: 10, textDecoration: 'none', fontSize: 15, fontWeight: 600 }}
            onMouseEnter={e => (e.target.style.background = '#0f766e')}
            onMouseLeave={e => (e.target.style.background = '#0D9488')}>
            See the Renderings
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Sponsors ── */
function SponsorsSection() {
  return (
    <section id="sponsors" style={{ padding: '80px 24px', background: '#fff', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#0f172a', margin: '0 0 64px', letterSpacing: '-1.5px' }}>Our Sponsors</h2>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'clamp(20px, 4vw, 80px)', flexWrap: 'wrap', paddingBottom: 20 }}>
          {SPONSORS.map(sponsor => (
            <div key={sponsor.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 140, minWidth: 200, flex: '1 1 auto', maxWidth: 320 }}>
              <img src={sponsor.logo} alt={`${sponsor.name} logo`} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', transform: sponsor.name === 'Johns Hopkins' ? 'scale(1.8)' : 'none' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Scrolling Code Block ── */
const CODE_LINES = [
  { indent: 0, parts: [{ c: '#475569', t: '// ReactGlove sensor loop' }] },
  { indent: 0, parts: [] },
  { indent: 0, parts: [{ c: '#7dd3fc', t: 'function ' }, { c: '#fbbf24', t: 'detectTremor' }, { c: '#e2e8f0', t: '(accel) {' }] },
  { indent: 1, parts: [{ c: '#7dd3fc', t: 'const ' }, { c: '#e2e8f0', t: 'threshold = ' }, { c: '#86efac', t: '0.5' }, { c: '#e2e8f0', t: ';' }] },
  { indent: 1, parts: [{ c: '#7dd3fc', t: 'if ' }, { c: '#e2e8f0', t: '(accel.magnitude > threshold) {' }] },
  { indent: 2, parts: [{ c: '#fbbf24', t: 'adjustWheelSpeed' }, { c: '#e2e8f0', t: '(accel);' }] },
  { indent: 1, parts: [{ c: '#e2e8f0', t: '}' }] },
  { indent: 0, parts: [{ c: '#e2e8f0', t: '}' }] },
  { indent: 0, parts: [] },
  { indent: 0, parts: [{ c: '#7dd3fc', t: 'function ' }, { c: '#fbbf24', t: 'adjustWheelSpeed' }, { c: '#e2e8f0', t: '(data) {' }] },
  { indent: 1, parts: [{ c: '#7dd3fc', t: 'const ' }, { c: '#e2e8f0', t: 'rpm = ' }, { c: '#fbbf24', t: 'calcRPM' }, { c: '#e2e8f0', t: '(data.freq);' }] },
  { indent: 1, parts: [{ c: '#fbbf24', t: 'setMotorSpeed' }, { c: '#e2e8f0', t: '(rpm);' }] },
  { indent: 0, parts: [{ c: '#e2e8f0', t: '}' }] },
  { indent: 0, parts: [] },
  { indent: 0, parts: [{ c: '#7dd3fc', t: 'function ' }, { c: '#fbbf24', t: 'calcRPM' }, { c: '#e2e8f0', t: '(freq) {' }] },
  { indent: 1, parts: [{ c: '#7dd3fc', t: 'return ' }, { c: '#e2e8f0', t: 'freq * ' }, { c: '#86efac', t: '60' }, { c: '#e2e8f0', t: ';' }] },
  { indent: 0, parts: [{ c: '#e2e8f0', t: '}' }] },
  { indent: 0, parts: [] },
  { indent: 0, parts: [{ c: '#475569', t: '// Initialize hardware' }] },
  { indent: 0, parts: [{ c: '#7dd3fc', t: 'const ' }, { c: '#e2e8f0', t: 'accel = ' }, { c: '#7dd3fc', t: 'new ' }, { c: '#fbbf24', t: 'Accelerometer' }, { c: '#e2e8f0', t: '();' }] },
  { indent: 0, parts: [{ c: '#e2e8f0', t: 'accel.start();' }] },
  { indent: 0, parts: [] },
  { indent: 0, parts: [{ c: '#fbbf24', t: 'setInterval' }, { c: '#e2e8f0', t: '(() => {' }] },
  { indent: 1, parts: [{ c: '#fbbf24', t: 'detectTremor' }, { c: '#e2e8f0', t: '(accel);' }] },
  { indent: 0, parts: [{ c: '#e2e8f0', t: '}, 10);' }] },
];

const VISIBLE_LINES = 10;

function ScrollingCodeBlock() {
  const doubled = [...CODE_LINES, ...CODE_LINES];
  const duration = CODE_LINES.length * 0.8;

  return (
    <div style={{ background: '#1e293b', borderRadius: 16, padding: 32, border: '1px solid #334155', fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 13.5, lineHeight: 1.75, color: '#94a3b8' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
          <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
        ))}
      </div>
      <div style={{ height: `${VISIBLE_LINES * 1.75}em`, overflow: 'hidden' }}>
        <div style={{ animation: `codeScroll ${duration}s linear infinite` }}>
          {doubled.map((line, i) => (
            <div key={i} style={{ paddingLeft: `${line.indent * 18}px` }}>
              {line.parts.length === 0
                ? '\u00A0'
                : line.parts.map((p, j) => <span key={j} style={{ color: p.c }}>{p.t}</span>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Mission (dark) ── */
function MissionSection() {
  return (
    <section style={{ background: '#0f172a', padding: '80px 24px' }}>
      <div className="mission-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'center' }}>
        <div>
          <span style={{ color: '#2dd4bf', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Our Mission</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#fff', margin: '16px 0 24px', letterSpacing: '-1.5px', lineHeight: 1.15 }}>
            Built for those who need it most.
          </h2>
          {[
            'Our team started this project because of our strong desire to end hand tremors. We all knew at least one relative or family friend who had Parkinson\'s and could not control their tremors. Seeing them struggle on daily tasks was unbearable.',
            'This planted the seed for our idea to create an anti-tremor glove, the ReactGlove. Our team studied coding Arduinos to create a working program that changes the wheel speed based on movement information from the accelerometer.',
            'After months of research, we created a fully-functional prototype with reaction wheels and wiring. We gained valuable connections with mentors from Brown University, the University of Houston, and the University of Texas. We aim to use our skills and resources in order to provide the greatest amount of success for the ReactGlove — one tremor at a time.',
          ].map((p, i) => (
            <p key={i} style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 15.5, marginBottom: i < 2 ? 16 : 0 }}>{p}</p>
          ))}
        </div>

        <ScrollingCodeBlock />
      </div>
    </section>
  );
}

/* ── Team ── */
function TeamSection() {
  return (
    <section id="team" style={{ padding: '80px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ color: '#0D9488', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Our Team</span>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 800, color: '#0f172a', margin: '12px 0 0', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
            The people behind the glove.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
          {/* Top Row: 3 people */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28, width: '100%', maxWidth: 1000 }}>
            {TEAM.slice(0, 3).map(member => (
              <div key={member.name} style={{ textAlign: 'center', padding: '36px 24px', background: '#f8fafc', borderRadius: 16, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {member.photo ? (
                  <div style={{ width: '100%', maxWidth: 180, aspectRatio: '1/1', borderRadius: 12, margin: '0 auto 24px', overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 4px 14px rgba(0,0,0,0.12)' }}>
                    <img src={member.photo} alt={member.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: member.name === 'Omar Reyes' ? '50% 35%' : 'top', display: 'block', transform: member.name === 'Omar Reyes' ? 'scale(1.5)' : 'none' }} />
                  </div>
                ) : (
                  <div style={{ width: '100%', maxWidth: 180, aspectRatio: '1/1', borderRadius: 12, background: 'linear-gradient(135deg, #0D9488, #0891b2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 32, fontWeight: 700, color: '#fff' }}>
                    {member.initials}
                  </div>
                )}
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>{member.name}</h3>
                <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.5, margin: '0 0 4px', minHeight: 42 }}>{member.role}</p>
                {member.school && <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.4, margin: '0 0 20px' }}>{member.school}</p>}
                {!member.school && <div style={{ marginBottom: 20 }} />}
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#94a3b8', textDecoration: 'none', fontSize: 14, fontWeight: 500, marginTop: 'auto' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#0D9488')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            ))}
          </div>
          
          {/* Bottom Row: 2 people */}
          <div className="team-bottom-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(280px, 315px))', gap: 28, justifyContent: 'center', width: '100%' }}>
            {TEAM.slice(3).map(member => (
              <div key={member.name} style={{ textAlign: 'center', padding: '36px 24px', background: '#f8fafc', borderRadius: 16, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {member.photo ? (
                  <img src={member.photo} alt={member.name}
                    style={{ width: '100%', maxWidth: 180, aspectRatio: '1/1', borderRadius: 12, objectFit: 'cover', objectPosition: 'top', margin: '0 auto 24px', display: 'block', border: '4px solid #fff', boxShadow: '0 4px 14px rgba(0,0,0,0.12)' }} />
                ) : (
                  <div style={{ width: '100%', maxWidth: 180, aspectRatio: '1/1', borderRadius: 12, background: 'linear-gradient(135deg, #0D9488, #0891b2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 32, fontWeight: 700, color: '#fff' }}>
                    {member.initials}
                  </div>
                )}
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>{member.name}</h3>
                <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.5, margin: '0 0 4px', minHeight: 42 }}>{member.role}</p>
                {member.school && <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.4, margin: '0 0 20px' }}>{member.school}</p>}
                {!member.school && <div style={{ marginBottom: 20 }} />}
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#94a3b8', textDecoration: 'none', fontSize: 14, fontWeight: 500, marginTop: 'auto' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#0D9488')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
const CONTACT_RECIPIENT = 'omireyes7@gmail.com';
const CONTACT_FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
const CONTACT_FALLBACK_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECIPIENT}`;

function ContactSection() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setError(false);
    const hasValidEndpoint = CONTACT_FORM_ENDPOINT && !CONTACT_FORM_ENDPOINT.includes('YOUR_FORM_ID');
    const endpoint = hasValidEndpoint ? CONTACT_FORM_ENDPOINT : CONTACT_FALLBACK_ENDPOINT;

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          message,
          _subject: `ReactGlove outreach from ${email}`,
          _captcha: 'false',
        })
      });
      if (res.ok) setSent(true);
      else setError(true);
    } catch {
      setError(true);
    }
  };

  return (
    <section id="contact" style={{ padding: '80px 24px', background: '#fff', borderTop: '1px solid #e2e8f0' }}>
      <div style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center' }}>
        <span style={{ color: '#0D9488', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Get in Touch</span>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#0f172a', margin: '12px 0 12px', letterSpacing: '-1.5px' }}>
          We'd love to hear from you.
        </h2>
        <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
          We reply to all questions and comments within 24 hours.
        </p>
        {sent ? (
          <div style={{ padding: 32, background: '#f0fdfa', borderRadius: 16, border: '1px solid #99f6e4' }}>
            <p style={{ color: '#0f766e', fontWeight: 600, fontSize: 17, margin: 0 }}>Thanks! We'll be in touch soon.</p>
          </div>
        ) : (
          <>
            {error && (
              <div style={{ padding: 16, marginBottom: 16, background: '#fef2f2', borderRadius: 10, border: '1px solid #fecaca' }}>
                <p style={{ color: '#b91c1c', fontWeight: 600, fontSize: 15, margin: 0 }}>Something went wrong. Please try again or email {CONTACT_RECIPIENT} directly.</p>
              </div>
            )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' }}>
            <input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} required
              style={{ padding: '14px 18px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 15, outline: 'none', fontFamily: 'inherit' }}
              onFocus={e => (e.target.style.borderColor = '#0D9488')}
              onBlur={e => (e.target.style.borderColor = '#e2e8f0')} />
            <textarea placeholder="Your message" value={message} onChange={e => setMessage(e.target.value)} rows={5}
              style={{ padding: '14px 18px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 15, outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
              onFocus={e => (e.target.style.borderColor = '#0D9488')}
              onBlur={e => (e.target.style.borderColor = '#e2e8f0')} />
            <button type="submit"
              style={{ background: '#0D9488', color: '#fff', padding: '14px', borderRadius: 10, border: 'none', fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
              onMouseEnter={e => (e.target.style.background = '#0f766e')}
              onMouseLeave={e => (e.target.style.background = '#0D9488')}>
              Send Message
            </button>
          </form>
          </>
        )}
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  const footerLinks = {
    ReactGlove: [
      { label: 'Contact', href: '#contact' },
      { label: 'Press', href: 'https://thebuzzmagazines.com/articles/2023/01/reacting-parkinsons-disease' },
      { label: 'Partnerships', href: '#sponsors' }
    ],
  };

  return (
    <footer style={{ background: '#0f172a', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 48, marginBottom: 56 }}>
          <div style={{ maxWidth: 400 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 14 }}>
              React<span style={{ color: '#2dd4bf' }}>Glove</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: '#475569', margin: 0 }}>
              Anti-tremor glove for those living with Parkinson's disease and neuromuscular conditions. One tremor at a time.
            </p>
          </div>
          <div className="footer-links-container" style={{ display: 'flex', gap: 64 }}>
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 13, margin: '0 0 16px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{heading}</h4>
                {links.map(l => (
                  <a key={l.label} href={l.href} target={l.href.startsWith('http') ? "_blank" : undefined} rel={l.href.startsWith('http') ? "noopener noreferrer" : undefined} style={{ display: 'block', color: '#475569', textDecoration: 'none', fontSize: 14, marginBottom: 10 }}
                    onMouseEnter={e => (e.target.style.color = '#2dd4bf')}
                    onMouseLeave={e => (e.target.style.color = '#475569')}>
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13, color: '#334155' }}>© 2026 ReactGlove. All rights reserved.</span>
          <span style={{ fontSize: 13, color: '#334155' }}>Anti-Tremor Glove · Reacting to Parkinson's, one tremor at a time.</span>
        </div>
      </div>
    </footer>
  );
}

/* ── Root ── */
export default function App() {
  return (
    <div style={{ minHeight: '100vh', fontFamily: "'Srotone', Arial, sans-serif" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RenderingsSection />
      <SponsorsSection />
      <MissionSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
