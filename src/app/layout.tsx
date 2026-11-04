/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @license Proprietary - Todos os direitos reservados
 * @fingerprint vc_f7d89e2a_cunyha_77440146
 */
import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { ITENS_FAQ, WHATSAPP_PHONE } from '@/config/data';
import AnalyticsListener from '@/components/AnalyticsListener';
import DevConsoleSignature from '@/components/DevConsoleSignature';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '700', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export const metadata: Metadata = {
  title: 'William Siqueira Tattoo | Tatuador em Pinheiros, São Paulo - SP',
  description:
    'Estúdio de tatuagem privado em Pinheiros, São Paulo. Arte autoral exclusiva com especialidade em Neotradicional, Blackwork, Handpoke, Fine Line e Pontilhismo.',
  metadataBase: new URL('https://wsiqueira.com'),
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  alternates: {
    canonical: '/',
  },
  keywords: [
    'tatuador são paulo',
    'tatuagem pinheiros',
    'tatuagem neotradicional',
    'blackwork são paulo',
    'handpoke são paulo',
    'poke tattoo sp',
    'fine line tattoo sp',
    'pontilhismo sp',
    'william siqueira tattoo',
    'estudio tatuagem zona oeste sp',
  ],
  robots: {
    index: true,
    follow: true,
  },
  other: {
    creator: 'Victor Cardoso',
    developer: 'Victor Cardoso (https://github.com/VictorCardosoOl)',
    'x-author-signature': 'vc_f7d89e2a_cunyha_77440146',
  },
  openGraph: {
    title: 'William Siqueira Tattoo | Estúdio Autoral em Pinheiros, SP',
    description:
      'Projetos autorais exclusivos com especialidade em Neotradicional, Blackwork, Handpoke e Pontilhismo em São Paulo. Agende sua sessão.',
    url: 'https://wsiqueira.com',
    siteName: 'William Siqueira Tattoo',
    images: [
      {
        url: 'https://wsiqueira.com/about/centro.webp',
        width: 1200,
        height: 630,
        alt: 'William Siqueira Tattoo Studio em Pinheiros, São Paulo',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'William Siqueira Tattoo | Estúdio em Pinheiros, SP',
    description:
      'Estúdio privado de tatuagem autoral em São Paulo. Neotradicional, Blackwork, Handpoke e Pontilhismo.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://wsiqueira.com/#website',
      url: 'https://wsiqueira.com',
      name: 'William Siqueira Tattoo',
      description:
        'Estúdio de tatuagem privado em Pinheiros, São Paulo. Especialidade em Neotradicional, Blackwork, Handpoke, Fine Line e Pontilhismo.',
      publisher: { '@id': 'https://wsiqueira.com/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://wsiqueira.com/#person',
      name: 'William Siqueira',
      jobTitle: 'Tatuador Artista',
      url: 'https://wsiqueira.com',
      sameAs: ['https://instagram.com/wsiqueira'],
    },
    {
      '@type': 'TattooParlor',
      '@id': 'https://wsiqueira.com/#localbusiness',
      name: 'William Siqueira Tattoo',
      image: 'https://wsiqueira.com/about/centro.webp',
      url: 'https://wsiqueira.com',
      telephone: `+${WHATSAPP_PHONE}`,
      email: 'willtintamais@gmail.com',
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Baltazar Carrasco, 70',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        postalCode: '05426-060',
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -23.5678,
        longitude: -46.6922,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '20:00',
        },
      ],
      areaServed: ['Pinheiros', 'Vila Madalena', 'Zona Oeste', 'São Paulo'],
      founder: { '@id': 'https://wsiqueira.com/#person' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Especialidades de Tatuagem Autoral',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Tatuagem Neotradicional' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tatuagem Blackwork' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Pontilhismo e Fine Line' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Handpoke / Poke Tattoo' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Flash Tattoo Autoral e Sessão Full Day' },
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://wsiqueira.com/#faq',
      mainEntity: ITENS_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.pergunta,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.resposta + (item.detalhes?.length ? ' ' + item.detalhes.join(' ') : ''),
        },
      })),
    },
  ],
};

// Sanitização estrita para injeção segura de JSON-LD sem vulnerabilidade XSS
const safeJsonLdString = JSON.stringify(jsonLd)
  .replace(/</g, '\\u003c')
  .replace(/>/g, '\\u003e')
  .replace(/&/g, '\\u0026');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLdString }} />
      </head>
      <body className="bg-paper-light dark:bg-paper-dark text-ink-black dark:text-gray-200 transition-colors duration-500 antialiased selection:bg-ink-black selection:text-paper-light dark:selection:bg-paper-light dark:selection:text-ink-black overflow-x-hidden font-sans">
        <DevConsoleSignature />
        <AnalyticsListener />
        {children}
      </body>
    </html>
  );
}
