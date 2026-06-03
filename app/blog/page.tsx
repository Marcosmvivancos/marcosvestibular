import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog · Fisioterapia Vestibular en Murcia | Marcos Martínez Vivancos',
  description: 'Artículos sobre fisioterapia vestibular, vértigo, mareo e inestabilidad. Contenido riguroso y accesible por Marcos Martínez Vivancos, fisioterapeuta vestibular en Murcia.',
}

export default function BlogIndex() {
  return (
    <>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
          --bg: #FFFFFF; --bg-warm: #F5F3EF;
          --ink: #1F2B38; --ink-mid: #2B3642; --ink-light: #5A6B78;
          --gold: #B28742; --gold-pale: #EAE0C8; --gold-mid: #8C6828;
          --border: #E2E0DA;
          --serif: 'Lora', Georgia, serif;
          --sans: 'DM Sans', system-ui, sans-serif;
        }
        body { font-family: var(--sans); background: var(--bg); color: var(--ink); line-height: 1.7; }
        a { color: inherit; text-decoration: none; }
        nav {
          position: sticky; top: 0; z-index: 200;
          background: rgba(255,255,255,0.97); backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          padding: 0 3rem; height: 66px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo { font-family: var(--serif); font-size: 16px; font-weight: 400; color: var(--ink); display: inline-flex; align-items: center; gap: 10px; }
        .nav-logo img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
        .nav-logo em { color: var(--gold); font-style: italic; }
        .nav-back { font-size: 13px; color: var(--ink-light); display: inline-flex; align-items: center; gap: 6px; border-bottom: 1px solid transparent; padding-bottom: 2px; transition: color 0.2s, border-color 0.2s; }
        .nav-back:hover { color: var(--gold-mid); border-color: var(--gold); }
        .blog-hero { padding: 5rem 3rem 4rem; border-bottom: 0.5px solid var(--border); }
        .blog-hero-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-light); font-weight: 400; margin-bottom: 1rem; }
        .blog-hero-eyebrow::before { content: ''; display: block; width: 16px; height: 1px; background: var(--gold); }
        .blog-hero h1 { font-family: var(--serif); font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 400; line-height: 1.12; letter-spacing: -0.025em; color: var(--ink); margin-bottom: 1rem; }
        .blog-hero h1 em { font-style: italic; color: var(--gold); }
        .blog-hero p { font-size: 16px; font-weight: 300; color: var(--ink-light); max-width: 540px; line-height: 1.8; }
        .blog-container { max-width: 1200px; margin: 0 auto; padding: 4rem 3rem 6rem; }
        .blog-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 3rem; }
        .blog-tag { font-size: 12px; color: var(--ink-mid); background: var(--bg-warm); padding: 6px 14px; border-radius: 20px; font-weight: 400; border: 0.5px solid var(--border); cursor: pointer; transition: background 0.2s, border-color 0.2s, color 0.2s; }
        .blog-tag.active { background: var(--gold-pale); border-color: var(--gold); color: var(--gold-mid); }
        .blog-featured { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; padding-bottom: 3.5rem; margin-bottom: 3.5rem; border-bottom: 0.5px solid var(--border); }
        .blog-featured-img { border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; border: 0.5px solid var(--border); }
        .blog-featured-img img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; display: block; transition: transform 0.4s ease; }
        .blog-featured:hover .blog-featured-img img { transform: scale(1.02); }
        .blog-featured-label { display: inline-flex; align-items: center; gap: 8px; font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold-mid); font-weight: 500; margin-bottom: 1rem; }
        .blog-featured-label::before { content: ''; display: block; width: 14px; height: 1px; background: var(--gold); }
        .blog-featured h2 { font-family: var(--serif); font-size: clamp(1.5rem, 2.5vw, 2rem); font-weight: 400; color: var(--ink); line-height: 1.3; margin-bottom: 1rem; letter-spacing: -0.015em; }
        .blog-featured p { font-size: 15px; font-weight: 300; color: var(--ink-light); line-height: 1.8; margin-bottom: 1.5rem; }
        .blog-read-more { font-size: 13px; font-weight: 500; color: var(--ink); display: inline-flex; align-items: center; gap: 6px; border-bottom: 1px solid var(--gold); padding-bottom: 2px; transition: color 0.2s, gap 0.2s; }
        .blog-read-more:hover { color: var(--gold-mid); gap: 10px; }
        .blog-grid-title { font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-light); font-weight: 400; margin-bottom: 2rem; display: flex; align-items: center; gap: 10px; }
        .blog-grid-title::before { content: ''; display: block; width: 16px; height: 1px; background: var(--gold); }
        .articles-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem 2rem; }
        .article-card { display: block; cursor: pointer; transition: opacity 0.2s; }
        .article-card:hover { opacity: 0.75; }
        .article-card-img { width: 100%; aspect-ratio: 16/9; border-radius: 10px; overflow: hidden; margin-bottom: 1.25rem; background: var(--bg-warm); border: 0.5px solid var(--border); }
        .article-card-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .article-placeholder { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--ink-light); }
        .article-placeholder span { font-size: 12px; font-weight: 300; opacity: 0.6; }
        .article-card-top { height: 2px; background: var(--gold); border-radius: 2px; margin-bottom: 1rem; }
        .article-card-cat { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--ink-mid); margin-bottom: 0.65rem; font-weight: 500; }
        .article-card h3 { font-family: var(--serif); font-size: 1.05rem; font-weight: 400; color: var(--ink); line-height: 1.45; margin-bottom: 0.65rem; }
        .article-card p { font-size: 13px; color: var(--ink-light); line-height: 1.75; font-weight: 300; }
        .article-more { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--ink); margin-top: 0.85rem; font-weight: 500; }
        .blog-footer { background: #2E3E4E; padding: 3rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem; }
        .blog-footer-brand { font-family: var(--serif); font-size: 16px; font-weight: 400; color: #FFFFFF; }
        .blog-footer-brand em { color: var(--gold); font-style: italic; }
        .blog-footer-link { font-size: 13px; color: rgba(255,255,255,0.7); display: inline-flex; align-items: center; gap: 6px; transition: color 0.2s; }
        .blog-footer-link:hover { color: var(--gold); }
        @media (max-width: 768px) {
          nav { padding: 0 1.25rem; height: 58px; }
          .blog-hero { padding: 3rem 1.25rem 2.5rem; }
          .blog-container { padding: 2.5rem 1.25rem 4rem; }
          .blog-featured { grid-template-columns: 1fr; gap: 1.75rem; }
          .articles-grid { grid-template-columns: 1fr; gap: 2rem; }
          .blog-footer { padding: 2rem 1.25rem; flex-direction: column; }
        }
        @media (max-width: 1024px) and (min-width: 769px) {
          .articles-grid { grid-template-columns: repeat(2, 1fr); }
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

      <div className="blog-hero">
        <div className="blog-hero-eyebrow">Blog · Fisioterapia vestibular</div>
        <h1>Vértigo, mareo y <em>equilibrio</em></h1>
        <p>Contenido riguroso y accesible sobre el sistema vestibular — para pacientes que quieren entender qué les ocurre y profesionales que quieren estar al día.</p>
      </div>

      <div className="blog-container">
        <div className="blog-tags">
          <span className="blog-tag active">Todos</span>
          <span className="blog-tag">Vértigo</span>
          <span className="blog-tag">Mareo crónico</span>
          <span className="blog-tag">Rehabilitación</span>
          <span className="blog-tag">Historia personal</span>
          <span className="blog-tag">Para profesionales</span>
        </div>

        <a href="/blog/vocacion-fisioterapia-vestibular/" className="blog-featured">
          <div className="blog-featured-img">
            <img src="/blog-portada.webp" alt="Cómo nació mi vocación por la fisioterapia vestibular en Murcia"/>
          </div>
          <div>
            <div className="blog-featured-label">Historia personal · Destacado</div>
            <h2>Cómo nació mi vocación por la fisioterapia vestibular en Murcia</h2>
            <p>El vértigo en casa, mi propio episodio y el camino desde Murcia hasta EUSES Girona. Esta es la historia que me llevó a especializarme en el sistema vestibular.</p>
            <span className="blog-read-more">Leer artículo →</span>
          </div>
        </a>

        <div className="blog-grid-title">Todos los artículos</div>
        <div className="articles-grid" style={{gridTemplateColumns:'1fr', maxWidth:'420px'}}>

          <a href="/blog/vocacion-fisioterapia-vestibular/" className="article-card">
            <div className="article-card-img">
              <img src="/blog-portada.webp" alt="Cómo nació mi vocación por la fisioterapia vestibular"/>
            </div>
            <div className="article-card-top"></div>
            <div className="article-card-cat">Historia personal</div>
            <h3>Cómo nació mi vocación por la fisioterapia vestibular en Murcia</h3>
            <p>El vértigo en casa, mi propio episodio y el camino desde Murcia hasta EUSES Girona.</p>
            <span className="article-more">Leer →</span>
          </a>

        </div>
      </div>

      <footer className="blog-footer">
        <div className="blog-footer-brand">Marcos <em>Martínez</em> Vivancos</div>
        <a href="/#contacto" className="blog-footer-link">¿Tienes mareo o vértigo? Escríbeme →</a>
      </footer>
    </>
  )
}
