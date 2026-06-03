'use client'

import { useEffect } from 'react'
import '../globals.css'
import Link from 'next/link'

export default function ParaPacientes() {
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
  <div className="pacientes-hero" style={{borderBottom:'3px solid var(--gold)',padding:'3rem 4rem 2.5rem'}}>
    <p className="pacientes-eyebrow">Información clínica · marcosmartinezvivancos.com</p>
    <h2 className="pacientes-h1" style={{fontSize:'2.2rem'}}>Todo lo que necesitas saber antes de tu primera visita</h2>
    <p className="pacientes-intro" style={{fontSize:'16px',maxWidth:'700px'}}>Si tienes vértigo, mareo o inestabilidad, estás en el lugar correcto. Esta sección responde las dudas más frecuentes antes de iniciar un tratamiento de fisioterapia vestibular.</p>
  </div>

  <div style={{maxWidth:'1100px',margin:'0 auto',padding:'3rem 4rem'}}>

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">¿Qué puedo tratar contigo?</h3>
      <div className="pacientes-card-grid" style={{gridTemplateColumns:'repeat(4,1fr)',gap:'1.25rem'}}>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>
          <h4>Vértigo posicional (VPPB)</h4>
          <p>La causa más frecuente de vértigo. Se trata con maniobras de reposicionamiento en pocas sesiones.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M3 12h18M12 3c-4.97 5.5-4.97 13 0 18M12 3c4.97 5.5 4.97 13 0 18"/></svg></div>
          <h4>Neuritis vestibular</h4>
          <p>Inflamación del nervio del equilibrio. La rehabilitación acelera la compensación central.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12"/><path d="M12 6v6l3 3"/></svg></div>
          <h4>Mareo crónico (MPPP)</h4>
          <p>Mareo persistente postural-perceptivo. Abordaje multidisciplinar con técnicas específicas.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-5 0v-15A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 8A2.5 2.5 0 0 1 17 10.5v9a2.5 2.5 0 0 1-5 0v-9A2.5 2.5 0 0 1 14.5 8z"/></svg></div>
          <h4>Migraña vestibular</h4>
          <p>Episodios de vértigo asociados a migraña. La fisioterapia reduce la frecuencia e intensidad.</p>
        </div>
      </div>
    </div>

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">¿Cómo es la primera consulta?</h3>
      <p>La primera visita dura aproximadamente <strong>60 minutos</strong>. Realizaremos una evaluación completa: historia clínica detallada, pruebas de equilibrio y estabilidad postural, exploración oculomotora y maniobras diagnósticas si es necesario.</p>
      <p style={{marginTop:'0.75rem'}}>Al finalizar tendrás un diagnóstico funcional y un plan de tratamiento personalizado con los objetivos y el número estimado de sesiones.</p>
      <div className="pacientes-tags">
        <span className="pacientes-tag">Sin lista de espera</span>
        <span className="pacientes-tag">Primera cita en &lt;72h</span>
        <span className="pacientes-tag">Colegiado Nº 3108</span>
        <span className="pacientes-tag">Murcia</span>
      </div>
    </div>

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">Preguntas frecuentes</h3>
      <div className="pacientes-faq">
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Necesito derivación médica para venir?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">No es necesario. Puedes contactar directamente sin derivación. Si tienes informes médicos previos (otorrinolaringología, neurología), tráelos a la primera visita.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Cuántas sesiones necesitaré?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Depende del diagnóstico. El VPPB suele resolverse en 1-3 sesiones. La rehabilitación vestibular por neuritis o mareo crónico puede requerir entre 6 y 12 sesiones.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿El tratamiento me puede marear más?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Durante algunas maniobras diagnósticas puedes notar mareo breve, que desaparece en segundos. Es esperado y no implica ningún riesgo. El objetivo es que notes mejoría progresiva en cada sesión.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Tienes convenio con mutuas o seguro privado?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Consulta directamente para conocer las opciones disponibles. La sesión también puede abonarse de forma privada con posibilidad de factura para tu seguro.</div>
        </div>
      </div>
    </div>

  </div>

  <div className="pacientes-cta">
    <div>
      <h3 className="pacientes-cta-title">¿Listo para dar el primer paso?</h3>
      <p className="pacientes-cta-sub">Escríbeme y concertamos tu primera visita en menos de 72 horas.</p>
    </div>
    <a href="/#contacto" className="pacientes-cta-btn">Escríbeme ahora</a>
  </div>
</main>
      `
    }}></div>
  );
}
