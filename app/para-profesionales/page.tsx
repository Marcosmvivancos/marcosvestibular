'use client'

import { useEffect } from 'react'
import '../globals.css'

export default function ParaProfesionales() {
  useEffect(() => {
    // FAQ accordion
    document.querySelectorAll('.pacientes-faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        if (!item) return;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.pacientes-faq-item').forEach(i => {
          i.classList.remove('open');
          i.querySelector('.pacientes-faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }, []);

  return (
    <div dangerouslySetInnerHTML={{
      __html: `
<nav id="navbar" style={{position:'sticky',top:'0',zIndex:200,background:'rgba(255,255,255,0.97)',backdropFilter:'blur(16px)',borderBottom:'1px solid var(--border)',padding:'0 4rem',height:'70px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
  <a href="/" className="nav-logo" style={{fontFamily:'var(--serif)',fontSize:'16px',fontWeight:400,color:'var(--ink)',textDecoration:'none',display:'inline-flex',alignItems:'center',gap:'10px'}}>
    <img src="/logo.jpg" alt="Logo fisiovestibular360" className="nav-logo-img"/>
    <span style={{letterSpacing:'0',wordSpacing:'2px'}}><span className="n-first">Marcos</span> <em>Martínez</em> <span className="n-last">Vivancos</span></span>
  </a>
  <ul className="nav-links" id="nav-links">
    <li><a href="/#areas">Áreas</a></li>
    <li><a href="/#sobre-mi">Sobre mí</a></li>
    <li><a href="/#blog">Blog</a></li>
    <li><a href="/#contacto" className="nav-cta">Contacto</a></li>
    <li className="nav-mobile-only"><a href="/para-pacientes" className="nav-mobile-pacientes">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      Para pacientes
    </a></li>
    <li className="nav-mobile-only"><a href="/para-profesionales" className="nav-mobile-profesionales">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>
      Para profesionales
    </a></li>
  </ul>
  <a href="/para-pacientes" className="btn-pacientes nav-desktop-only" style={{textDecoration:'none'}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    Para pacientes
  </a>
  <a href="/para-profesionales" className="btn-profesionales nav-desktop-only" style={{textDecoration:'none'}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>
    Para profesionales
  </a>
  <button className="nav-hamburger" aria-label="Abrir menú" onClick={(e) => { document.getElementById('nav-links')?.classList.toggle('open');(e.currentTarget as HTMLElement).classList.toggle('open') }}>
    <span></span><span></span><span></span>
  </button>
</nav>

<main>
  <div className="pacientes-hero profesionales-hero" style={{borderBottom:'3px solid var(--sage)',padding:'3rem 4rem 2.5rem'}}>
    <p className="pacientes-eyebrow profesionales-eyebrow">Recursos clínicos · marcosmartinezvivancos.com</p>
    <h2 className="pacientes-h1" style={{fontSize:'2.2rem'}}>Formación, derivaciones y colaboración profesional</h2>
    <p className="pacientes-intro" style={{fontSize:'16px',maxWidth:'700px'}}>Esta sección está dirigida a médicos, fisioterapeutas y otros profesionales sanitarios que quieran conocer mi enfoque clínico, derivar pacientes o explorar vías de colaboración.</p>
  </div>

  <div style={{maxWidth:'1100px',margin:'0 auto',padding:'3rem 4rem'}} className="profesionales-panel">

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">Áreas de especialización</h3>
      <div className="pacientes-card-grid" style={{gridTemplateColumns:'repeat(4,1fr)',gap:'1.25rem'}}>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
          <h4>Rehabilitación vestibular</h4>
          <p>Protocolo de evaluación y tratamiento basado en la evidencia para pacientes con patología vestibular periférica y central.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div>
          <h4>Maniobras de reposicionamiento</h4>
          <p>Maniobra de Epley, Semont y variantes. Gestión del VPPB de canal posterior, horizontal y anterior.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/></svg></div>
          <h4>Evaluación postural y del equilibrio</h4>
          <p>Valoración con FallSkip, pruebas de Romberg modificado, Dynamic Gait Index y test de marcha con doble tarea.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
          <h4>Abordaje del MPPP</h4>
          <p>Tratamiento multidisciplinar del mareo persistente postural-perceptivo con integración de técnicas de habituación y exposición gradual.</p>
        </div>
      </div>
    </div>

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">Derivaciones</h3>
      <p>Acepto derivaciones de médicos de familia, otorrinolaringólogos, neurólogos y otros especialistas. Para una derivación formal incluye en el informe: <strong>diagnóstico principal, pruebas realizadas</strong> (audiometría, VHIT, VNG si disponibles) y <strong>objetivo terapéutico esperado</strong>.</p>
      <p style={{marginTop:'0.75rem'}}>El paciente será evaluado en la primera visita y recibirás un informe de evolución si lo solicitas expresamente.</p>
      <div className="pacientes-tags">
        <span className="pacientes-tag profesionales-tag">ORL</span>
        <span className="pacientes-tag profesionales-tag">Neurología</span>
        <span className="pacientes-tag profesionales-tag">Medicina de familia</span>
        <span className="pacientes-tag profesionales-tag">Medicina interna</span>
        <span className="pacientes-tag profesionales-tag">Geriatría</span>
      </div>
    </div>

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">Preguntas frecuentes</h3>
      <div className="pacientes-faq profesionales-faq">
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Qué formación tienes en fisioterapia vestibular?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Soy graduado en Fisioterapia con Máster en Fisioterapia Neurológica y Vestibular por la Universidad de Murcia, y formado en EUSES (Girona) en rehabilitación del equilibrio. Colegiado Nº 3108 en el Colegio de Fisioterapeutas de la Región de Murcia.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Puedo solicitar informe de evolución de mi paciente?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Sí. Si lo indicas en la derivación, emito un informe de evaluación inicial y otro de alta con la evolución funcional y las pruebas realizadas durante el tratamiento.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Realizas sesiones de formación o talleres?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Sí, estoy disponible para talleres formativos en clínicas, centros de salud o sesiones clínicas hospitalarias sobre patología vestibular, manejo del VPPB y escalas de evaluación del equilibrio.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Colaboras con otros profesionales de forma habitual?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Sí, tengo vías de colaboración activas con ORL y neurología en Murcia. Si te interesa establecer un circuito de derivación bidireccional, escríbeme para concretar los detalles.</div>
        </div>
      </div>
    </div>

  </div>

  <div className="pacientes-cta profesionales-cta">
    <div>
      <h3 className="pacientes-cta-title">¿Hablamos de colaborar?</h3>
      <p className="pacientes-cta-sub">Escríbeme para derivaciones, informes o propuestas formativas.</p>
    </div>
    <a href="/#contacto" className="pacientes-cta-btn" style={{background:'var(--sage)'}}>Contacto profesional</a>
  </div>
</main>
      `
    }}></div>
  );
}
