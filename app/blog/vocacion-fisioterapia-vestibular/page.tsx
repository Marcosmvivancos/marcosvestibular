import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cómo nació mi vocación por la fisioterapia vestibular en Murcia | Marcos Martínez Vivancos',
  description: 'Fisioterapeuta vestibular en Murcia. Te cuento cómo el vértigo, el mareo y los trastornos del equilibrio marcaron mi camino hacia la rehabilitación vestibular.',
  keywords: 'fisioterapia vestibular Murcia, rehabilitación vestibular, vértigo posicional, trastornos del equilibrio, EUSES Girona, mareo inestabilidad',
  openGraph: {
    title: 'Cómo nació mi vocación por la fisioterapia vestibular en Murcia',
    description: 'Te cuento cómo el vértigo, el mareo y los trastornos del equilibrio marcaron mi camino hacia la rehabilitación vestibular.',
    type: 'article',
  },
}

export default function BlogPost() {
  return (
    <>
      <style>{`
        :root {
          --bg: #FFFFFF; --bg-warm: #F5F3EF; --bg-deep: #ECEAE5;
          --ink: #1F2B38; --ink-mid: #2B3642; --ink-light: #5A6B78;
          --gold: #B28742; --gold-pale: #EAE0C8; --gold-mid: #8C6828;
          --sage: #7A8F84; --border: #E2E0DA;
          --serif: 'Lora', Georgia, serif;
          --sans: 'DM Sans', system-ui, sans-serif;
        }
        .blog-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          padding: 0 3rem; height: 66px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .blog-nav-logo {
          font-family: var(--serif); font-size: 16px; font-weight: 400;
          color: var(--ink); text-decoration: none;
          display: inline-flex; align-items: center; gap: 10px;
        }
        .blog-nav-logo em { color: var(--gold); font-style: italic; }
        .blog-nav-logo img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; }
        .blog-nav-back {
          font-size: 13px; color: var(--ink-light); text-decoration: none;
          display: inline-flex; align-items: center; gap: 6px;
          border-bottom: 1px solid transparent; padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .blog-nav-back:hover { color: var(--gold-mid); border-color: var(--gold); }
        .article-hero { width: 100%; max-height: 520px; overflow: hidden; position: relative; }
        .article-hero img { width: 100%; height: 520px; object-fit: cover; object-position: center 30%; display: block; }
        .article-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 30%, rgba(31,43,56,0.65) 100%);
        }
        .article-hero-meta { position: absolute; bottom: 2.5rem; left: 3rem; color: white; }
        .article-category {
          font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--gold); font-weight: 500; margin-bottom: 0.5rem;
          display: flex; align-items: center; gap: 8px;
        }
        .article-category::before { content: ''; display: block; width: 16px; height: 1px; background: var(--gold); }
        .article-hero-title {
          font-family: var(--serif); font-size: clamp(1.6rem, 3vw, 2.6rem);
          font-weight: 400; line-height: 1.2; color: white; max-width: 700px; margin-bottom: 1rem;
        }
        .article-byline { font-size: 13px; color: rgba(255,255,255,0.75); }
        .article-wrap { max-width: 720px; margin: 0 auto; padding: 4rem 2rem 6rem; }
        .article-intro {
          font-size: 18px; font-weight: 300; color: var(--ink-mid);
          line-height: 1.85; margin-bottom: 2.5rem;
          border-left: 3px solid var(--gold); padding-left: 1.25rem;
        }
        .article-body h2 {
          font-family: var(--serif); font-size: 1.5rem; font-weight: 400;
          color: var(--ink); line-height: 1.3; margin: 2.5rem 0 1rem;
        }
        .article-body p { font-size: 16px; font-weight: 300; color: var(--ink-mid); line-height: 1.85; margin-bottom: 1.25rem; }
        .article-body strong { font-weight: 500; color: var(--ink); }
        .article-img { width: 100%; margin: 2.5rem 0; border-radius: 14px; overflow: hidden; border: 0.5px solid var(--border); }
        .article-img img { width: 100%; display: block; object-fit: cover; max-height: 420px; }
        .article-img-caption { padding: 0.75rem 1rem; font-size: 12px; color: var(--ink-light); font-style: italic; background: var(--bg-warm); text-align: center; }
        .article-cta {
          margin-top: 3rem; padding: 2rem; background: var(--bg-warm);
          border-radius: 12px; border: 0.5px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;
        }
        .article-cta p { font-size: 15px; color: var(--ink-mid); font-weight: 300; line-height: 1.6; flex: 1; }
        .article-cta a {
          background: var(--ink); color: var(--bg); padding: 10px 22px; border-radius: 3px;
          font-size: 12px; font-weight: 400; letter-spacing: 0.08em; text-transform: uppercase;
          white-space: nowrap; text-decoration: none; transition: background 0.2s;
        }
        .article-cta a:hover { background: var(--gold-mid); }
        .article-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2.5rem; }
        .article-tag { font-size: 12px; color: var(--gold-mid); background: var(--gold-pale); padding: 5px 12px; border-radius: 20px; }
        @media (max-width: 768px) {
          .blog-nav { padding: 0 1.25rem; height: 58px; }
          .article-hero img { height: 320px; }
          .article-hero-meta { left: 1.25rem; bottom: 1.5rem; }
          .article-wrap { padding: 2.5rem 1.25rem 4rem; }
          .article-intro { font-size: 16px; }
          .article-body h2 { font-size: 1.3rem; }
          .article-body p { font-size: 15px; }
          .article-cta { flex-direction: column; }
        }
      `}</style>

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

      <section className="article-hero">
        <img src="/blog-portada.webp" alt="Grupo de fisioterapeutas en el Máster de Fisioterapia Vestibular EUSES Girona" />
        <div className="article-hero-overlay"></div>
        <div className="article-hero-meta">
          <div className="article-category">Historia personal · Fisioterapia vestibular</div>
          <h1 className="article-hero-title">Cómo nació mi vocación por la fisioterapia vestibular en Murcia</h1>
          <div className="article-byline">Marcos Martínez Vivancos · Fisioterapeuta vestibular</div>
        </div>
      </section>

      <article className="article-wrap">
        <p className="article-intro">
          Mi interés por la <strong>fisioterapia vestibular</strong> — el campo que aborda el vértigo, el mareo y los trastornos del equilibrio — no empezó en un máster ni en un libro. Empezó mucho antes, en casa.
        </p>

        <div className="article-body">
          <h2>El vértigo en mi entorno familiar</h2>
          <p>Desde pequeño viví de cerca varias crisis de vértigo en mi familia. Crisis que no llegaron a resolverse del todo: sin tratamiento específico, sin seguimiento. Todo quedaba bajo una etiqueta muy común — <strong>&ldquo;vértigo posicional&rdquo;</strong> — que hoy, con formación en <strong>rehabilitación vestibular</strong>, entiendo mucho mejor y sé que merece mucho más que una etiqueta.</p>

          <h2>Cuando sufrí vértigo por primera vez</h2>
          <p>Al tiempo, fui yo quien lo experimentó. Fue durante unas jornadas de formación sobre fibrosis quística. Un vértigo repentino, de segundos, que no olvidaré. Tuve que salir como pude buscando aire, ampliando la base de sustentación, con inestabilidad importante y náuseas. Al final encontré un parque y un banco donde recomponerme.</p>
          <p>Ahí entendí de verdad lo <strong>incapacitante que puede ser el vértigo</strong> y cómo un trastorno del sistema vestibular puede alterar por completo la vida diaria de una persona.</p>

          <h2>Fisioterapia, equilibrio y el inicio de todo</h2>
          <p>Tras terminar los grados de Fisioterapia y Logopedia en la <strong>Universidad de Murcia</strong>, empecé a trabajar con personas con demencia. Fue entonces cuando tomé conciencia de la enorme cantidad de patologías que cursan con <strong>alteraciones del equilibrio y riesgo de caídas</strong> — y de lo mucho que puede aportar la fisioterapia.</p>
          <p>Desde enseñar a la persona a moverse mejor, trabajar patrones de movimiento, adaptar el entorno, escucharla y comprender sus factores personales. Entendí que cada persona es un mundo. Nuestro trabajo consiste en adaptarnos a ella, no al revés.</p>

          <h2>Riesgo de caídas: mi Trabajo Fin de Máster</h2>
          <p>Mi interés me llevó a realizar el <strong>Trabajo Fin de Máster sobre riesgo de caídas en personas con demencia</strong>, utilizando el dispositivo de análisis biomecánico FallSkip, en el marco del Máster en Fisioterapia Neurológica del Niño y del Adulto de la Universidad de Murcia.</p>

          <div className="article-img">
            <img src="/blog-fallskip.webp" alt="Dispositivo FallSkip para análisis biomecánico del equilibrio y riesgo de caídas" />
            <div className="article-img-caption">Dispositivo FallSkip utilizado en el TFM sobre riesgo de caídas en personas con demencia</div>
          </div>

          <p>Gracias a ese trabajo pude identificar perfiles de riesgo y diseñar intervenciones específicas con seguimiento — algo que, con perspectiva, valoro enormemente haber podido realizar en ese momento.</p>

          <h2>Práctica clínica en patología neurológica</h2>
          <p>Durante este período cursaba también el <strong>Máster en Fisioterapia Neurológica del Niño y del Adulto</strong> en la Universidad de Murcia, junto a un grupo de compañeros con quienes compartí muchas horas de formación clínica.</p>

          <div className="article-img">
            <img src="/blog-master-murcia.webp" alt="Grupo de estudiantes del Máster en Fisioterapia Neurológica en la Universidad de Murcia" />
            <div className="article-img-caption">Compañeros del Máster en Fisioterapia Neurológica del Niño y del Adulto · Universidad de Murcia</div>
          </div>

          <p>Posteriormente desarrollé mi labor clínica trabajando con personas con esclerosis múltiple, ataxia, Parkinson, poliomielitis y otras enfermedades neurodegenerativas. Cada caso me planteaba nuevas preguntas — y cada pregunta me acercaba más a la fisioterapia vestibular.</p>

          <h2>El descubrimiento de la rehabilitación vestibular</h2>
          <p>Con todas esas inquietudes, me inscribí en un curso online sobre patologías vestibulares impartido por Sergi Lucas y Javi Fernández — centrado en el vértigo, el mareo, la inestabilidad y el papel del fisioterapeuta en su tratamiento.</p>
          <p>Y lo digo claro: <strong>me apasionó</strong>. Y también me colapsé con tanta información. Pero sobre todo descubrí algo: la rehabilitación vestibular me interesaba incluso más que la neurorrehabilitación, y eso ya era decir mucho.</p>

          <h2>Formación especializada: Máster en Fisioterapia Vestibular en EUSES</h2>
          <p>Tras reflexionarlo, me matriculé en el <strong>Máster en Fisioterapia Vestibular y Funcional del Equilibrio en EUSES (Girona)</strong> — la formación de referencia en España en este campo. Desde la Región de Murcia, me desplazaba a Girona para seguir formándome.</p>

          <div className="article-img">
            <img src="/blog-euses.webp" alt="Marcos Martínez Vivancos a la entrada de EUSES Girona, Máster en Fisioterapia Vestibular" />
            <div className="article-img-caption">Primer día en EUSES · Girona · Máster en Fisioterapia Vestibular y Funcional del Equilibrio</div>
          </div>

          <p>Y así, junto a un grupo extraordinario de compañeros fisioterapeutas de toda España, completé la formación que me ha permitido acompañar hoy a personas con vértigo, mareo e inestabilidad desde Murcia con un abordaje riguroso, actualizado y centrado en cada persona.</p>
        </div>

        <div className="article-tags">
          <span className="article-tag">Fisioterapia vestibular Murcia</span>
          <span className="article-tag">Rehabilitación vestibular</span>
          <span className="article-tag">Vértigo posicional</span>
          <span className="article-tag">Trastornos del equilibrio</span>
          <span className="article-tag">EUSES Girona</span>
          <span className="article-tag">Mareo e inestabilidad</span>
        </div>

        <div className="article-cta">
          <p>Si tienes vértigo, mareo o inestabilidad y buscas un <strong>fisioterapeuta vestibular en Murcia</strong>, puedes escribirme. Estaré encantado de orientarte.</p>
          <a href="/#contacto">Escríbeme</a>
        </div>
      </article>
    </>
  )
}
