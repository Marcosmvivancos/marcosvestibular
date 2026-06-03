import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fisioterapeuta Vestibular en Murcia | Mareo y Vértigo · Marcos Martínez Vivancos',
  description: 'Fisioterapeuta especializado en mareo, vértigo e inestabilidad en Murcia. Tratamiento del VPPB, neuritis vestibular, migraña vestibular y MPPP. Divulgación basada en evidencia.',
  keywords: 'fisioterapeuta vértigo Murcia, rehabilitación vestibular Murcia, mareo fisioterapia Murcia, VPPB Murcia, neuritis vestibular Murcia',
  authors: [{ name: 'Marcos Martínez Vivancos' }],
  robots: 'index, follow',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  alternates: {
    canonical: 'https://marcosmartinezvivancos.com/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Marcos Martínez Vivancos – Fisioterapia Vestibular',
    title: 'Fisioterapeuta Vestibular en Murcia | Mareo y Vértigo',
    description: 'Fisioterapeuta en Murcia especializado en el sistema vestibular. Si tienes mareo, vértigo o inestabilidad, aquí encontrarás información clara y basada en evidencia.',
    url: 'https://marcosmartinezvivancos.com/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fisioterapeuta Vestibular en Murcia | Marcos Martínez Vivancos',
    description: 'Mareo, vértigo e inestabilidad en Murcia. Divulgación sobre el sistema vestibular basada en evidencia científica.',
  },
  other: {
    'geo.region': 'ES-MU',
    'geo.placename': 'Murcia',
    'geo.position': '37.9834;-1.1299',
    'ICBM': '37.9834, -1.1299',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://marcosmartinezvivancos.com/#persona",
      "name": "Marcos Martínez Vivancos",
      "jobTitle": "Fisioterapeuta",
      "description": "Fisioterapeuta en Murcia especializado en el sistema vestibular: mareo, vértigo, inestabilidad, VPPB, neuritis vestibular, migraña vestibular y MPPP.",
      "url": "https://marcosmartinezvivancos.com/",
      "email": "marcosmvivancos@gmail.com",
      "sameAs": [
        "https://www.instagram.com/fisiovestibular360/",
        "https://www.facebook.com/profile.php?id=61583444948307"
      ],
      "knowsAbout": [
        "Fisioterapia vestibular",
        "Rehabilitación vestibular",
        "Vértigo posicional paroxístico benigno (VPPB)",
        "Neuritis vestibular",
        "Migraña vestibular",
        "Mareo postural perceptual persistente (MPPP)",
        "Inestabilidad postural",
        "Sistema vestibular"
      ],
      "worksFor": {
        "@type": "LocalBusiness",
        "@id": "https://marcosmartinezvivancos.com/#negocio"
      }
    },
    {
      "@type": ["LocalBusiness", "MedicalBusiness"],
      "@id": "https://marcosmartinezvivancos.com/#negocio",
      "name": "Marcos Martínez Vivancos – Fisioterapia Vestibular",
      "description": "Fisioterapia vestibular en Murcia. Tratamiento y divulgación sobre mareo, vértigo, VPPB, neuritis vestibular, migraña vestibular e inestabilidad postural.",
      "url": "https://marcosmartinezvivancos.com/",
      "email": "marcosmvivancos@gmail.com",
      "telephone": "",
      "priceRange": "€€",
      "currenciesAccepted": "EUR",
      "paymentAccepted": "Efectivo, transferencia",
      "areaServed": {
        "@type": "City",
        "name": "Murcia",
        "sameAs": "https://www.wikidata.org/wiki/Q12225"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Murcia",
        "addressRegion": "Región de Murcia",
        "addressCountry": "ES"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 37.9834,
        "longitude": -1.1299
      },
      "medicalSpecialty": "PhysicalTherapy",
      "hasMap": "https://maps.google.com/?q=Murcia,+España",
      "sameAs": [
        "https://www.instagram.com/fisiovestibular360/",
        "https://www.facebook.com/profile.php?id=61583444948307"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://marcosmartinezvivancos.com/#web",
      "url": "https://marcosmartinezvivancos.com/",
      "name": "Marcos Martínez Vivancos – Fisioterapia Vestibular en Murcia",
      "description": "Blog y divulgación sobre el sistema vestibular: mareo, vértigo e inestabilidad. Fisioterapeuta en Murcia.",
      "inLanguage": "es",
      "publisher": {
        "@id": "https://marcosmartinezvivancos.com/#persona"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://marcosmartinezvivancos.com/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué fisioterapeuta trata el vértigo en Murcia?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Marcos Martínez Vivancos es fisioterapeuta en Murcia especializado en el sistema vestibular. Trata el vértigo posicional (VPPB), la neuritis vestibular, la migraña vestibular y el mareo crónico (MPPP) mediante fisioterapia basada en evidencia."
          }
        },
        {
          "@type": "Question",
          "name": "¿Dónde puedo tratar el VPPB en Murcia?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El VPPB o vértigo posicional paroxístico benigno puede tratarse con maniobras de reposicionamiento. Marcos Martínez Vivancos, fisioterapeuta vestibular en Murcia, aplica este tratamiento con alta tasa de éxito."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué es la fisioterapia vestibular?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La fisioterapia vestibular es una rama especializada que trata los trastornos del sistema del equilibrio: mareo, vértigo, inestabilidad y alteraciones de la orientación espacial. En Murcia, Marcos Martínez Vivancos ofrece valoración y tratamiento en esta área."
          }
        }
      ]
    }
  ]
}` }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
