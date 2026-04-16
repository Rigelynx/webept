import { useEffect, useRef, useState } from 'react';
import EditableText from './EditableText';
import heroImg from '../assets/hero-product.png';
import aboutImg from '../assets/about-cosmic.png';
import surveyImg from '../assets/survey-banner.png';

const DEFAULT_CONTENT = {
  heroTitle: 'Explora el Universo EPT',
  heroSubtitle: 'Una plataforma pensada para entender lo que la gente realmente piensa. Crea encuestas, recopila datos y toma mejores decisiones.',
  heroBadge: 'Versión 2026',
  feat1Title: 'Diseño Intuitivo',
  feat1Desc: 'No necesitas ser experto. La interfaz está diseñada para que cualquier persona pueda crear encuestas profesionales en minutos.',
  feat2Title: 'Resultados al Instante',
  feat2Desc: 'Visualiza las respuestas en tiempo real con gráficos claros. Sin esperas, sin complicaciones.',
  feat3Title: 'Datos Seguros',
  feat3Desc: 'Toda la información se almacena localmente en tu navegador. Tú tienes el control total de tus datos.',
  aboutTitle: '¿Qué es EPT?',
  aboutText: 'EPT nació como un proyecto para facilitar la recopilación de opiniones de manera rápida y visual. Ya sea para un proyecto escolar, una investigación de mercado o una simple votación, EPT te da las herramientas para hacerlo bien.',
  ctaTitle: 'Tu opinión importa',
  ctaText: 'Participa en las encuestas activas y ayudanos a construir algo mejor. Solo toma un par de minutos.',
  stat1: '100+',
  stat1Label: 'Encuestas creadas',
  stat2: '500+',
  stat2Label: 'Respuestas recopiladas',
  stat3: '99%',
  stat3Label: 'Satisfacción',
  testimonial1: 'Muy fácil de usar. Pude crear mi encuesta para el proyecto en menos de 5 minutos.',
  testimonial1Author: 'Carlos M.',
  testimonial1Role: 'Estudiante',
  testimonial2: 'Me impresionó lo bien que se ven los resultados. Los gráficos son súper claros.',
  testimonial2Author: 'Ana R.',
  testimonial2Role: 'Investigadora',
  testimonial3: 'La sección de IA es un plus increíble. Puedes analizar respuestas con cualquier modelo.',
  testimonial3Author: 'Diego L.',
  testimonial3Role: 'Emprendedor',
};

/* Hook para detectar cuando un elemento entra en pantalla */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const num = parseInt(target.replace(/\D/g, ''), 10) || 0;
        const duration = 2000;
        const steps = 60;
        const increment = num / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= num) {
            setCount(num);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function LandingPage({ editMode, content, onContentChange, onNavigate }) {
  const c = { ...DEFAULT_CONTENT, ...content };
  const update = (key) => (val) => onContentChange({ ...c, [key]: val });

  const [featRef, featInView] = useInView();
  const [aboutRef, aboutInView] = useInView();
  const [statsRef, statsInView] = useInView();
  const [testRef, testInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="page-content">
      {/* ===== HERO ===== */}
      <section className="hero-section" id="hero">
        <div className="hero-inner">
          <div className="hero-badge-pill">
            <span className="badge-dot" />
            <EditableText tag="span" value={c.heroBadge} onChange={update('heroBadge')} editMode={editMode} />
          </div>
          <EditableText tag="h1" className="hero-title" value={c.heroTitle} onChange={update('heroTitle')} editMode={editMode} />
          <EditableText tag="p" className="hero-subtitle" value={c.heroSubtitle} onChange={update('heroSubtitle')} editMode={editMode} multiline />
          <img src={heroImg} alt="EPT Producto" className="hero-image" loading="lazy" />
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => onNavigate('builder')}>
              Crear Encuesta
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('viewer')}>
              Responder Encuesta
            </button>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className={`features-section section-reveal ${featInView ? 'revealed' : ''}`} id="features" ref={featRef}>
        <h2 className="section-title">¿Por qué EPT?</h2>
        <p className="section-subtitle">Herramientas simples para obtener respuestas reales</p>
        <div className="features-grid">
          {[
            { icon: (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--nebula-purple-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6"/><path d="M12 9v6"/>
              </svg>
            ), titleKey: 'feat1Title', descKey: 'feat1Desc' },
            { icon: (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--stellar-cyan)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            ), titleKey: 'feat2Title', descKey: 'feat2Desc' },
            { icon: (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--nebula-pink-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            ), titleKey: 'feat3Title', descKey: 'feat3Desc' },
          ].map((feat, i) => (
            <div className={`glass-card feature-card stagger-item stagger-${i + 1}`} key={i}>
              <div className="feature-icon-wrapper">{feat.icon}</div>
              <EditableText tag="h3" className="feature-title" value={c[feat.titleKey]} onChange={update(feat.titleKey)} editMode={editMode} />
              <EditableText tag="p" className="feature-desc" value={c[feat.descKey]} onChange={update(feat.descKey)} editMode={editMode} multiline />
            </div>
          ))}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className={`stats-section section-reveal ${statsInView ? 'revealed' : ''}`} ref={statsRef}>
        <div className="stats-grid">
          {[
            { key: 'stat1', labelKey: 'stat1Label', suffix: '+' },
            { key: 'stat2', labelKey: 'stat2Label', suffix: '+' },
            { key: 'stat3', labelKey: 'stat3Label', suffix: '%' },
          ].map((stat, i) => (
            <div className="stat-item" key={i}>
              <div className="stat-number">
                {editMode ? (
                  <EditableText tag="span" value={c[stat.key]} onChange={update(stat.key)} editMode={editMode} />
                ) : (
                  <AnimatedCounter target={c[stat.key]} suffix="" />
                )}
              </div>
              <EditableText tag="p" className="stat-label" value={c[stat.labelKey]} onChange={update(stat.labelKey)} editMode={editMode} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className={`about-section section-reveal ${aboutInView ? 'revealed' : ''}`} id="about" ref={aboutRef}>
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img src={aboutImg} alt="Universo EPT" className="about-image" loading="lazy" />
            <div className="about-image-glow" />
          </div>
          <div className="about-text">
            <EditableText tag="h2" value={c.aboutTitle} onChange={update('aboutTitle')} editMode={editMode} />
            <EditableText tag="p" value={c.aboutText} onChange={update('aboutText')} editMode={editMode} multiline />
            <button className="btn btn-secondary" onClick={() => onNavigate('ai')}>
              Probar IA
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={`testimonials-section section-reveal ${testInView ? 'revealed' : ''}`} ref={testRef}>
        <h2 className="section-title">Lo que dicen los usuarios</h2>
        <p className="section-subtitle">Opiniones reales de personas que usan EPT</p>
        <div className="testimonials-grid">
          {[
            { textKey: 'testimonial1', authorKey: 'testimonial1Author', roleKey: 'testimonial1Role', color: 'var(--nebula-purple)' },
            { textKey: 'testimonial2', authorKey: 'testimonial2Author', roleKey: 'testimonial2Role', color: 'var(--stellar-cyan)' },
            { textKey: 'testimonial3', authorKey: 'testimonial3Author', roleKey: 'testimonial3Role', color: 'var(--nebula-pink)' },
          ].map((t, i) => (
            <div className={`glass-card testimonial-card stagger-item stagger-${i + 1}`} key={i}>
              <div className="testimonial-quote" style={{ borderColor: t.color }}>
                <EditableText tag="p" value={c[t.textKey]} onChange={update(t.textKey)} editMode={editMode} multiline />
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: t.color }}>
                  {c[t.authorKey]?.charAt(0) || '?'}
                </div>
                <div>
                  <EditableText tag="strong" value={c[t.authorKey]} onChange={update(t.authorKey)} editMode={editMode} />
                  <EditableText tag="span" className="testimonial-role" value={c[t.roleKey]} onChange={update(t.roleKey)} editMode={editMode} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={`cta-section section-reveal ${ctaInView ? 'revealed' : ''}`} id="cta" ref={ctaRef}>
        <div className="cta-card">
          <img src={surveyImg} alt="Encuestas" className="cta-image" loading="lazy" />
          <EditableText tag="h2" value={c.ctaTitle} onChange={update('ctaTitle')} editMode={editMode} />
          <EditableText tag="p" value={c.ctaText} onChange={update('ctaText')} editMode={editMode} multiline />
          <button className="btn btn-primary" onClick={() => onNavigate('viewer')}>
            Ir a Encuestas
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-inner">
          <p>© 2026 <span>EPT</span> · Universo de Innovación</p>
          <div className="footer-links">
            <button onClick={() => onNavigate('builder')}>Crear Encuesta</button>
            <button onClick={() => onNavigate('ai')}>IA</button>
            <button onClick={() => onNavigate('results')}>Resultados</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
