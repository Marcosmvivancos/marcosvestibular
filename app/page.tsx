'use client'

import { useEffect } from 'react'
import './globals.css'

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
  });
  document.querySelectorAll('#nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      const navLinks = document.getElementById('nav-links');
      if (navLinks) navLinks.classList.remove('open');
    });
  });

  // ── Back to top ──
  const btt = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (btt) btt.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
  }, { passive: true });

  // ── Active nav on scroll ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => navObserver.observe(s));

  // ── Accordion ──
  function toggleArea(card: Element) {
    const isOpen = card.classList.contains('open');
    document.querySelectorAll('.area-card.open').forEach(c => c.classList.remove('open'));
    if (!isOpen) card.classList.add('open');
  }

  // ── Contact form ──
  async function handleSubmit(e: Event) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn') as HTMLButtonElement | null;
    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    if (!btn || !form) return;
    btn.textContent = 'Enviando…';
    btn.disabled = true;
    try {
      const res = await fetch((form as HTMLFormElement & { action: string }).action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        btn.textContent = 'Mensaje enviado ✓';
        btn.classList.add('sent');
        form.reset();
      } else {
        btn.textContent = 'Error — inténtalo de nuevo';
        btn.disabled = false;
      }
    } catch {
      btn.textContent = 'Error — inténtalo de nuevo';
      btn.disabled = false;
    }
  }

  // ── Slider ──
  let currentSlide = 0;
  const totalSlides = 3;
  let isDragging = false;
  let startX = 0;
  let dragDelta = 0;

  function goToSlide(n: number) {
    currentSlide = (n + totalSlides) % totalSlides;
    const heroTrack = document.getElementById('heroTrack');
    if (heroTrack) heroTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  const slider = document.getElementById('heroSlider');
  if (slider) {
    const onStart = (x: number) => { isDragging = true; startX = x; dragDelta = 0; };
    const onMove  = (x: number) => { if (!isDragging) return; dragDelta = x - startX; };
    const onEnd   = () => {
      if (!isDragging) return; isDragging = false;
      if (dragDelta < -40) goToSlide(currentSlide + 1);
      else if (dragDelta > 40) goToSlide(currentSlide - 1);
    };
    slider.addEventListener('mousedown',  (e: MouseEvent) => onStart(e.clientX));
    window.addEventListener('mousemove',  (e: MouseEvent) => { if (isDragging) onMove(e.clientX); });
    window.addEventListener('mouseup',    onEnd);
    slider.addEventListener('touchstart', (e: TouchEvent) => onStart(e.touches[0].clientX), {passive:true});
    slider.addEventListener('touchmove',  (e: TouchEvent) => onMove(e.touches[0].clientX),  {passive:true});
    slider.addEventListener('touchend',   onEnd);
  }

  // ── Panel Para Profesionales ──
  const openProfBtn = document.getElementById('openProfesionales');
  const closeProfBtn = document.getElementById('closeProfesionales');
  const profPanel = document.getElementById('profesionalesPanel');
  const profOverlay = document.getElementById('profesionalesOverlay');
  const profCta = document.getElementById('profesionalesCta');

  function openProfPanel() {
    if (!profPanel || !profOverlay) return;
    profPanel.classList.add('open');
    profOverlay.classList.add('open');
    profPanel.setAttribute('aria-hidden', 'false');
    profOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeProfPanel() {
    if (!profPanel || !profOverlay) return;
    profPanel.classList.remove('open');
    profOverlay.classList.remove('open');
    profPanel.setAttribute('aria-hidden', 'true');
    profOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openProfBtn) openProfBtn.addEventListener('click', openProfPanel);
  if (closeProfBtn) closeProfBtn.addEventListener('click', closeProfPanel);
  if (profOverlay) profOverlay.addEventListener('click', closeProfPanel);
  if (profCta) profCta.addEventListener('click', closeProfPanel);

  // FAQ acordeón profesionales
  document.querySelectorAll('.profesionales-faq-item .pacientes-faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.profesionales-faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.pacientes-faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── Panel Para Pacientes ──
  const openBtn = document.getElementById('openPacientes');
  const closeBtn = document.getElementById('closePacientes');
  const panel = document.getElementById('pacientesPanel');
  const overlay = document.getElementById('pacientesOverlay');
  const ctaBtn = document.getElementById('pacientesCta');

  function openPanel() {
    if (!panel || !overlay) return;
    panel.classList.add('open');
    overlay.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closePanel() {
    if (!panel || !overlay) return;
    panel.classList.remove('open');
    overlay.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openPanel);
  if (closeBtn) closeBtn.addEventListener('click', closePanel);
  if (overlay) overlay.addEventListener('click', closePanel);
  if (ctaBtn) ctaBtn.addEventListener('click', closePanel);

  // ── FAQ accordion ──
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

  // Expose functions to inline HTML handlers
  (window as Window & typeof globalThis & { toggleArea: typeof toggleArea; handleSubmit: typeof handleSubmit; goToSlide: typeof goToSlide }).toggleArea = toggleArea;
  (window as Window & typeof globalThis & { toggleArea: typeof toggleArea; handleSubmit: typeof handleSubmit; goToSlide: typeof goToSlide }).handleSubmit = handleSubmit;
  (window as Window & typeof globalThis & { toggleArea: typeof toggleArea; handleSubmit: typeof handleSubmit; goToSlide: typeof goToSlide }).goToSlide = goToSlide;
  }, [])

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: `<!-- NAV -->
<nav id="navbar">
  <a href="#" className="nav-logo">
    <img src="/logo.jpg" alt="Logo fisiovestibular360" className="nav-logo-img"/>
    <span style={{letterSpacing:'0',wordSpacing:'2px'}}><span className="n-first">Marcos</span> <em>Martínez</em> <span className="n-last">Vivancos</span></span>
  </a>
  <ul className="nav-links" id="nav-links">
    <li><a href="#areas">Áreas</a></li>
    <li><a href="#sobre-mi">Sobre mí</a></li>
    <li><a href="#blog">Blog</a></li>
    <li><a href="#contacto" className="nav-cta">Contacto</a></li>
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

<!-- ── PANEL PARA PACIENTES ── -->
<div className="pacientes-panel" id="pacientesPanel" role="dialog" aria-label="Sección para pacientes" aria-hidden="true">
  <div className="pacientes-header">
    <div className="pacientes-header-left">
      <span className="pacientes-gold-dot" aria-hidden="true"></span>
      <span className="pacientes-header-title">Para pacientes</span>
    </div>
    <button className="pacientes-close" id="closePacientes" aria-label="Cerrar panel">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Volver a la web
    </button>
  </div>

  <div className="pacientes-hero">
    <p className="pacientes-eyebrow">Información clínica · marcosmartinezvivancos.com</p>
    <h2 className="pacientes-h1">Todo lo que necesitas saber antes de tu primera visita</h2>
    <p className="pacientes-intro">Si tienes vértigo, mareo o inestabilidad, estás en el lugar correcto. Esta sección responde las dudas más frecuentes antes de iniciar un tratamiento de fisioterapia vestibular.</p>
  </div>

  <div className="pacientes-content">

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">¿Qué puedo tratar contigo?</h3>
      <div className="pacientes-card-grid">
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          </div>
          <h4>Vértigo posicional (VPPB)</h4>
          <p>La causa más frecuente de vértigo. Se trata con maniobras de reposicionamiento en pocas sesiones.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M3 12h18M12 3c-4.97 5.5-4.97 13 0 18M12 3c4.97 5.5 4.97 13 0 18"/></svg>
          </div>
          <h4>Neuritis vestibular</h4>
          <p>Inflamación del nervio del equilibrio. La rehabilitación acelera la compensación central.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12"/><path d="M12 6v6l3 3"/></svg>
          </div>
          <h4>Mareo crónico (MPPP)</h4>
          <p>Mareo persistente postural-perceptivo. Abordaje multidisciplinar con técnicas específicas.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-5 0v-15A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 8A2.5 2.5 0 0 1 17 10.5v9a2.5 2.5 0 0 1-5 0v-9A2.5 2.5 0 0 1 14.5 8z"/></svg>
          </div>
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">No es necesario. Puedes contactar directamente sin derivación. Si tienes informes médicos previos (otorrinolaringología, neurología), tráelos a la primera visita.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Cuántas sesiones necesitaré?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Depende del diagnóstico. El VPPB suele resolverse en 1-3 sesiones. La rehabilitación vestibular por neuritis o mareo crónico puede requerir entre 6 y 12 sesiones.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿El tratamiento me puede marear más?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Durante algunas maniobras diagnósticas puedes notar mareo breve, que desaparece en segundos. Es esperado y no implica ningún riesgo. El objetivo es que notes mejoría progresiva en cada sesión.</div>
        </div>
        <div className="pacientes-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Tienes convenio con mutuas o seguro privado?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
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
    <a href="#contacto" className="pacientes-cta-btn" id="pacientesCta">Escríbeme ahora</a>
  </div>
</div>

<!-- ── OVERLAY ── -->
<div className="pacientes-overlay" id="pacientesOverlay" aria-hidden="true"></div>

<!-- ── PANEL PARA PROFESIONALES ── -->
<div className="pacientes-panel profesionales-panel" id="profesionalesPanel" role="dialog" aria-label="Sección para profesionales" aria-hidden="true">
  <div className="pacientes-header profesionales-header">
    <div className="pacientes-header-left">
      <span className="pacientes-gold-dot profesionales-sage-dot" aria-hidden="true"></span>
      <span className="pacientes-header-title">Para profesionales</span>
    </div>
    <button className="pacientes-close" id="closeProfesionales" aria-label="Cerrar panel">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Volver a la web
    </button>
  </div>

  <div className="pacientes-hero profesionales-hero">
    <p className="pacientes-eyebrow profesionales-eyebrow">Recursos clínicos · marcosmartinezvivancos.com</p>
    <h2 className="pacientes-h1">Formación, derivaciones y colaboración profesional</h2>
    <p className="pacientes-intro">Esta sección está dirigida a médicos, fisioterapeutas y otros profesionales sanitarios que quieran conocer mi enfoque clínico, derivar pacientes o explorar vías de colaboración.</p>
  </div>

  <div className="pacientes-content">

    <div className="pacientes-section">
      <h3 className="pacientes-section-title">Áreas de especialización</h3>
      <div className="pacientes-card-grid">
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </div>
          <h4>Rehabilitación vestibular</h4>
          <p>Protocolo de evaluación y tratamiento basado en la evidencia para pacientes con patología vestibular periférica y central.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
          </div>
          <h4>Maniobras de reposicionamiento</h4>
          <p>Maniobra de Epley, Semont y variantes. Gestión del VPPB de canal posterior, horizontal y anterior.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/></svg>
          </div>
          <h4>Evaluación postural y del equilibrio</h4>
          <p>Valoración con FallSkip, pruebas de Romberg modificado, Dynamic Gait Index y test de marcha con doble tarea.</p>
        </div>
        <div className="pacientes-card">
          <div className="pacientes-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Soy graduado en Fisioterapia con Máster en Fisioterapia Neurológica y Vestibular por la Universidad de Murcia, y formado en EUSES (Girona) en rehabilitación del equilibrio. Colegiado Nº 3108 en el Colegio de Fisioterapeutas de la Región de Murcia.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Puedo solicitar informe de evolución de mi paciente?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Sí. Si lo indicas en la derivación, emito un informe de evaluación inicial y otro de alta con la evolución funcional y las pruebas realizadas durante el tratamiento.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Realizas sesiones de formación o talleres?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div className="pacientes-faq-a">Sí, estoy disponible para talleres formativos en clínicas, centros de salud o sesiones clínicas hospitalarias sobre patología vestibular, manejo del VPPB y escalas de evaluación del equilibrio.</div>
        </div>
        <div className="pacientes-faq-item profesionales-faq-item">
          <button className="pacientes-faq-q" aria-expanded="false">
            ¿Colaboras con otros profesionales de forma habitual?
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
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
    <a href="#contacto" className="pacientes-cta-btn" id="profesionalesCta">Contacto profesional</a>
  </div>
</div>

<!-- ── OVERLAY PROFESIONALES ── -->
<div className="pacientes-overlay" id="profesionalesOverlay" aria-hidden="true"></div>

<!-- HERO -->
<section className="hero" aria-label="Presentación">
  <div className="hero-left reveal">
    <div className="hero-eyebrow">
      Fisioterapeuta vestibular en Murcia
    </div>
    <h1>Rehabilitación vestibular<br><em>centrada en ti</em></h1>
    <p className="hero-desc">
      Soy fisioterapeuta especializado en rehabilitación vestibular. Aquí comparto contenido riguroso y accesible sobre mareo, vértigo e inestabilidad — para que entiendas qué te ocurre y cómo se aborda.
    </p>
    <div className="hero-actions">
      <a href="#blog" className="btn-primary">Leer el blog</a>
      <a href="#sobre-mi" className="btn-outline">Conoce mi enfoque →</a>
    </div>
  </div>
  <div className="hero-right reveal reveal-d2">
    <div className="hero-slider-wrap" id="heroSlider">
      <div className="hero-slider-track" id="heroTrack">

        <!-- Slide 1 -->
        <div className="hero-slide">
          <img src="mareada.png" alt="Mujer con vértigo apoyándose por mareo"/>
        </div>

        <!-- Slide 2 -->
        <div className="hero-slide">
          <img src="pasillosuper.png" alt="Persona con inestabilidad en supermercado"/>
        </div>

        <!-- Slide 3 -->
        <div className="hero-slide">
          <img src="mareocoche.png" alt="Mujer con mareo dentro de un coche"/>
        </div>

      </div>

      <!-- Arrows -->
      <button className="slider-arrow slider-arrow-left" onClick={() => { goToSlide(currentSlide - 1) }} aria-label="Anterior">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button className="slider-arrow slider-arrow-right" onClick={() => { goToSlide(currentSlide + 1) }} aria-label="Siguiente">
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>

      <!-- Dots -->
      <div className="hero-slider-dots" id="heroDots">
        <button className="slider-dot active" onClick={() => { goToSlide(0) }}></button>
        <button className="slider-dot" onClick={() => { goToSlide(1) }}></button>
        <button className="slider-dot" onClick={() => { goToSlide(2) }}></button>
      </div>
    </div>

    <div className="hero-img-badge">
      <span className="hero-img-badge-dot"></span>
      Fisioterapia vestibular · Murcia
    </div>
  </div>
</section>

<hr className="divider">

<!-- ÁREAS -->
<section id="areas" className="areas">
  <div className="areas-header">
    <div className="reveal areas-title-wrap">
      <div className="areas-eyebrow-row">
        <div className="areas-eyebrow-dot"></div>
        <span className="areas-eyebrow-text">Información para el paciente</span>
      </div>
      <h2 className="areas-main-title">Lo que necesitas <em>saber</em></h2>
      <div className="areas-title-rule"></div>
    </div>
  </div>
  <div className="areas-grid">

    <div className="area-card reveal" onClick={() => { toggleArea(this) }}>
      <div className="area-card-front">
        <div className="area-card-top">
          <div className="area-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg></div>
          <span className="area-toggle-icon">+</span>
        </div>
        <h3>¿Qué es la rehabilitación vestibular?</h3>
        <p className="area-card-preview">Terapia especializada y basada en evidencia para tratar el mareo, el vértigo y los problemas de equilibrio.</p>
        <div className="area-gold-rule"></div>
      </div>
      <div className="area-body">
        <div className="area-body-inner">
          <p>La fisioterapia vestibular es una especialidad terapéutica eficaz para mejorar los síntomas de mareo, vértigo y problemas de equilibrio. Se basa en un programa de ejercicios personalizados y adaptados a cada persona.</p>
          <p>El objetivo es ayudar al cuerpo a compensar la alteración vestibular, mejorando la coordinación entre el oído interno, los ojos, el cerebro, los músculos y los nervios — reduciendo el vértigo, mejorando la estabilidad y facilitando las actividades del día a día.</p>
        </div>
      </div>
    </div>

    <div className="area-card reveal reveal-d1" onClick={() => { toggleArea(this) }}>
      <div className="area-card-front">
        <div className="area-card-top">
          <div className="area-ico"><svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg></div>
          <span className="area-toggle-icon">+</span>
        </div>
        <h3>¿Síntomas de una alteración vestibular?</h3>
        <p className="area-card-preview">El sistema vestibular puede generar síntomas muy variados. Reconocerlos es el primer paso.</p>
        <div className="area-gold-rule"></div>
      </div>
      <div className="area-body">
        <div className="area-body-inner">
          <ul>
            <li>Vértigo</li>
            <li>Mareo</li>
            <li>Inestabilidad al caminar</li>
            <li>Sensación de balanceo o flotación</li>
            <li>Aturdimiento</li>
            <li>Incomodidad visual o sensación de no enfocar bien</li>
            <li>Dificultad para concentrarse</li>
            <li>Entre otros</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="area-card reveal reveal-d1" onClick={() => { toggleArea(this) }}>
      <div className="area-card-front">
        <div className="area-card-top">
          <div className="area-ico"><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
          <span className="area-toggle-icon">+</span>
        </div>
        <h3>¿Quién puede beneficiarse?</h3>
        <p className="area-card-preview">Muchas condiciones vestibulares responden bien a este tipo de abordaje. Es posible que la tuya también.</p>
        <div className="area-gold-rule"></div>
      </div>
      <div className="area-body">
        <div className="area-body-inner">
          <ul>
            <li>Vértigo posicional paroxístico benigno (VPPB)</li>
            <li>Enfermedad de Ménière e hidrops</li>
            <li>Mareo postural perceptual persistente (MPPP)</li>
            <li>Neuritis y neuronitis vestibular</li>
            <li>Migraña vestibular</li>
            <li>Cinetosis — mal de transporte, mal del mar</li>
            <li>Alteraciones del equilibrio en personas mayores</li>
            <li>Hiporreflexia vestibular o asimetría vestibular</li>
            <li>Neurinoma del acústico</li>
            <li>Síndromes postraumáticos craneales</li>
            <li>Enfermedades centrales con problemas de equilibrio</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="area-card reveal reveal-d2" onClick={() => { toggleArea(this) }}>
      <div className="area-card-front">
        <div className="area-card-top">
          <div className="area-ico"><svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
          <span className="area-toggle-icon">+</span>
        </div>
        <h3>¿Es segura la rehabilitación vestibular?</h3>
        <p className="area-card-preview">Respaldada por evidencia científica. Aplicable tanto en fases agudas como crónicas.</p>
        <div className="area-gold-rule"></div>
      </div>
      <div className="area-body">
        <div className="area-body-inner">
          <p>Existe evidencia científica que respalda la rehabilitación vestibular como un tratamiento seguro y eficaz en lesiones vestibulares periféricas, tanto unilaterales como bilaterales, en fases agudas y crónicas.</p>
          <p>Siempre se realiza con una valoración previa individualizada y se adapta al estado y las necesidades de cada persona.</p>
        </div>
      </div>
    </div>

  </div>
</section>

<hr className="divider">

<!-- SOBRE MÍ -->
<section id="sobre-mi" className="about">
  <div className="about-grid">
    <div className="about-img-wrap reveal">
      <div className="about-portrait">
        <img src="/logo.jpg" alt="Marcos Martínez Vivancos — Fisioterapeuta vestibular en Murcia" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top',display:'block'}}/>
      </div>
      <div className="about-badge">
        <strong>Col.</strong>
        Nº 3108
      </div>
    </div>
    <div className="reveal reveal-d2">
      <span className="section-eyebrow">Sobre mí</span>
      <h2 className="about-name">Marcos <em>Martínez</em> Vivancos</h2>
      <p className="about-text">
        Fisioterapeuta y logopeda formado en la Universidad de Murcia. Desde mis primeras prácticas entendí que escuchar y comprender a cada persona es tan importante como la técnica — y fue trabajando con pacientes cuando descubrí el campo de los trastornos del equilibrio, un área que desde el principio me apasionó.
      </p>
      <p className="about-text">
        Completé el <strong>Máster en Fisioterapia Vestibular y Funcional del Equilibrio</strong> en EUSES con el fin de especializarme en los trastornos vestibulares y ofrecer un abordaje más preciso, cercano y centrado en las personas que conviven con mareo, vértigo o inestabilidad.
      </p>
      <div className="credentials">
        <div className="cred"><div className="cred-dot"></div><span>Graduado en Fisioterapia</span></div>
        <div className="cred"><div className="cred-dot"></div><span>Formación avanzada en fisioterapia vestibular</span></div>
        <div className="cred"><div className="cred-dot"></div><span>Actualización continua en neurología del equilibrio</span></div>
        <div className="cred"><div className="cred-dot"></div><span>Divulgación para pacientes y profesionales sanitarios</span></div>
      </div>
    </div>
  </div>
</section>

<hr className="divider">

<!-- BLOG -->
<section id="blog" className="blog">
  <div className="blog-header">
    <div className="reveal">
      <span className="section-eyebrow">Últimas entradas</span>
      <h2 className="section-title">Artículos recientes</h2>
    </div>
    <a href="/blog/" className="btn-outline reveal" style={{marginBottom:'1rem'}}>Ver todos →</a>
  </div>
  <div className="blog-grid">
    <a href="/blog/vocacion-fisioterapia-vestibular/" className="blog-card reveal">
      <div className="blog-card-image">
        <img src="/logo.jpg" alt="Cómo nació mi vocación por la fisioterapia vestibular" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center 30%',display:'block'}}/>
      </div>
      <div className="blog-card-top"></div>
      <div className="blog-category">Historia personal · Fisioterapia vestibular</div>
      <h3>Cómo nació mi vocación por la fisioterapia vestibular en Murcia</h3>
      <p>El vértigo en casa, mi propio episodio y el camino desde Murcia hasta EUSES Girona. Esta es la historia que me llevó a especializarme.</p>
      <span className="blog-more">Leer artículo →</span>
    </a>
    <a href="#" className="blog-card reveal reveal-d1">
      <div className="blog-card-image">
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="180" fill="#F5F4F1"/>
          <!-- Figura en movimiento — líneas tinta sobre claro -->
          <circle cx="160" cy="42" r="13" fill="none" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <line x1="160" y1="55" x2="160" y2="104" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <!-- Brazos en posición de ejercicio -->
          <path d="M 160 74 Q 138 65 122 74" fill="none" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <path d="M 160 74 Q 182 65 198 74" fill="none" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <!-- Piernas -->
          <line x1="160" y1="104" x2="138" y2="138" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <line x1="160" y1="104" x2="182" y2="138" stroke="#1F2B38" stroke-width="2" opacity="0.85"/>
          <!-- Ondas de equilibrio en ocre -->
          <path d="M 72 90 Q 88 76 104 90 Q 120 104 136 90" fill="none" stroke="#B28742" stroke-width="2" opacity="0.7"/>
          <path d="M 184 90 Q 200 76 216 90 Q 232 104 248 90" fill="none" stroke="#B28742" stroke-width="2" opacity="0.7"/>
          <!-- Línea suelo -->
          <line x1="100" y1="140" x2="220" y2="140" stroke="#B28742" stroke-width="1.5" opacity="0.4"/>
          <text x="160" y="168" text-anchor="middle" font-family="'DM Sans',system-ui,sans-serif" font-size="9" fill="#1F2B38" letter-spacing="0.1em" opacity="0.55">EJERCICIOS · EQUILIBRIO</text>
        </svg>
      </div>
      <div className="blog-card-top"></div>
      <div className="blog-category">Ejercicio · Equilibrio</div>
      <h3>Ejercicios de Cawthorne-Cooksey: qué son y para qué sirven</h3>
      <p>Una de las herramientas más utilizadas en la recuperación del sistema vestibular, explicada de forma accesible para quien los necesita.</p>
      <span className="blog-more">Leer artículo →</span>
    </a>
    <a href="#" className="blog-card reveal reveal-d2">
      <div className="blog-card-image">
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="180" fill="#7A8F84"/>
          <!-- Onda persistente — blanco sobre salvia -->
          <path d="M 28 90 Q 46 58 64 90 Q 82 122 100 90 Q 118 58 136 90 Q 154 122 172 90 Q 190 58 208 90 Q 226 122 244 90 Q 262 58 292 90" fill="none" stroke="white" stroke-width="2" opacity="0.8"/>
          <!-- Segunda onda más suave -->
          <path d="M 28 104 Q 55 84 82 104 Q 109 124 136 104 Q 163 84 190 104 Q 217 124 244 104 Q 271 84 292 104" fill="none" stroke="white" stroke-width="1" opacity="0.35"/>
          <!-- Punto de persistencia -->
          <circle cx="280" cy="90" r="5" fill="white" opacity="0.9"/>
          <circle cx="280" cy="90" r="10" fill="none" stroke="white" stroke-width="1" opacity="0.4"/>
          <circle cx="280" cy="90" r="18" fill="none" stroke="white" stroke-width="0.5" opacity="0.2"/>
          <!-- Flecha indicadora -->
          <line x1="244" y1="90" x2="268" y2="90" stroke="white" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.6"/>
          <text x="160" y="168" text-anchor="middle" font-family="'DM Sans',system-ui,sans-serif" font-size="9" fill="white" letter-spacing="0.1em" opacity="0.75">MAREO CRÓNICO · MPPP</text>
        </svg>
      </div>
      <div className="blog-card-top"></div>
      <div className="blog-category">Mareo crónico · MPPP</div>
      <h3>Cuando el mareo no desaparece: qué es el MPPP y por qué importa</h3>
      <p>El mareo postural perceptual persistente es frecuente y a menudo infradiagnosticado. Entender el mecanismo ya cambia la experiencia.</p>
      <span className="blog-more">Leer artículo →</span>
    </a>
  </div>
</section>

<!-- CONTACTO -->
<section id="contacto" className="contact-section">
  <div className="contact-grid">
    <div className="reveal">
      <span className="section-eyebrow">Contacto</span>
      <h2 className="section-title">Escríbeme</h2>
      <p className="section-intro">Estoy a su disposición para resolver cualquier duda. No dude en enviarme un mensaje — le responderé lo antes posible.</p>
      <div className="contact-info-items">
        <a href="mailto:marcosmartinezvivancos@gmail.com" className="contact-item">
          <div className="contact-ico"><svg viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/></svg></div>
          marcosmartinezvivancos@gmail.com
        </a>
        <a href="https://www.instagram.com/fisiovestibular360/" className="contact-item" target="_blank" rel="noopener">
          <div className="contact-ico"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="var(--gold-mid)" stroke="none"/></svg></div>
          @fisiovestibular360
        </a>
        <a href="https://www.facebook.com/profile.php?id=61583444948307" className="contact-item" target="_blank" rel="noopener">
          <div className="contact-ico"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></div>
          Marcos Martínez Vivancos
        </a>
      </div>
    </div>
    <div className="contact-form reveal reveal-d2">
      <form id="contactForm" action="https://formspree.io/f/mbdbvjkk" method="POST" onsubmit="handleSubmit(event)">
        <input type="hidden" name="_subject" value="Nueva consulta desde marcosmartinezvivancos.com">
        <input type="hidden" name="_replyto" value="">
        <div className="form-row">
          <div className="form-group">
            <label>Nombre</label>
            <input type="text" name="nombre" placeholder="Tu nombre" required>
          </div>
          <div className="form-group">
            <label>Apellidos</label>
            <input type="text" name="apellidos" placeholder="Tus apellidos">
          </div>
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="tu@correo.com" required>
        </div>
        <div className="form-group">
          <label>Motivo</label>
          <select name="motivo">
            <option value="">¿Sobre qué te gustaría escribirme?</option>
            <option>Tengo vértigo o mareo y quiero orientación</option>
            <option>Me han diagnosticado VPPB</option>
            <option>Tengo mareo crónico o MPPP</option>
            <option>Inestabilidad o problemas de equilibrio</option>
            <option>Migraña vestibular o neuritis</option>
            <option>Consulta para profesionales sanitarios</option>
            <option>Colaboración o proyecto</option>
            <option>Otra consulta</option>
          </select>
        </div>
        <div className="form-group">
          <label>Mensaje</label>
          <textarea name="mensaje" rows="4" placeholder="Escribe aquí tu mensaje…" required></textarea>
        </div>
        <button type="submit" className="form-submit" id="submitBtn">Enviar mensaje</button>
      </form>
    </div>
  </div>
</section>

<hr className="divider">

<!-- FOOTER -->
<footer>
  <div className="footer-top">
    <div>
      <div className="footer-brand">Marcos <em>Martínez</em> Vivancos</div>
      <div className="footer-tagline">Fisioterapeuta vestibular · Murcia</div>
    </div>
    <div>
      <div className="footer-nav-title">Navegación</div>
      <ul className="footer-nav-list">
        <li><a href="#">Inicio</a></li>
        <li><a href="#areas">Áreas</a></li>
        <li><a href="#sobre-mi">Sobre mí</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </div>
    <div>
      <div className="footer-nav-title">Redes sociales</div>
      <div className="footer-social">
        <a href="https://www.instagram.com/fisiovestibular360/" className="soc-btn" title="Instagram" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
        <a href="https://www.facebook.com/profile.php?id=61583444948307" className="soc-btn" title="Facebook" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="mailto:marcosmartinezvivancos@gmail.com" className="soc-btn" title="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/></svg>
        </a>
      </div>
    </div>
  </div>
  <div className="footer-bottom">
    <p>© 2026 Marcos Martínez Vivancos. Todos los derechos reservados.</p>
    <div className="footer-legal">
      <a href="#">Política de privacidad</a>
      <a href="#">Aviso legal</a>
      <a href="#">Cookies</a>
    </div>
  </div>
</footer>

<!-- BACK TO TOP -->
<button className="back-to-top" id="backToTop" onClick={() => { window.scrollTo({top:0,behavior:'smooth'}) }} aria-label="Volver arriba">
  <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
</button>`
      }}
    />
  )
}
