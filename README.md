# Marcos Martínez Vivancos — Fisioterapia Vestibular

Web profesional de fisioterapia vestibular en Murcia.

## Stack

- [Next.js 14](https://nextjs.org/) — framework React con exportación estática
- Desplegado en [Vercel](https://vercel.com)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio en GitHub
2. Ve a [vercel.com](https://vercel.com) → New Project → importa el repo
3. Vercel detecta Next.js automáticamente → Deploy

## Despliegue en GitHub Pages

Añade en `next.config.js`:
```js
basePath: '/nombre-del-repo'
```
Y activa GitHub Pages desde Settings → Pages → GitHub Actions.

## Estructura

```
app/
  layout.tsx     # HTML shell, metadatos SEO, fonts
  page.tsx       # Página principal completa
  globals.css    # Todos los estilos
public/
  logo.jpg       # Logo circular
  mareada.png    # Imagen slider 1
  pasillosuper.png  # Imagen slider 2
  mareocoche.png # Imagen slider 3
  robots.txt
  sitemap.xml
```
