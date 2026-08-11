import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import { SITE_CONFIG, SCHEMA_ORG, META } from '@/lib/constants'
import Navbar from '@/components/navigation/Navbar'
import Footer from '@/components/layout/Footer'
import { Analytics } from '@/components/Analytics'
import { MotionProvider } from '@/components/providers/MotionProvider'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: META.home.title,
    template: '%s | Nisit Care Homes Inc.',
  },
  description: META.home.description,
  keywords: [
    'disability support Calgary',
    'family support Calgary',
    'PDD support Calgary',
    'FSCD support Calgary',
    'developmental disability Calgary',
    'children disability services Calgary',
    'community access support Calgary',
    'life skills support Calgary',
    'senior home support Calgary',
    'Nisit Care Homes',
    'disability care Alberta',
    'residential support Calgary',
  ],
  authors: [{ name: 'Nisit Care Homes Inc.' }],
  creator: 'Nisit Care Homes Inc.',
  publisher: 'Nisit Care Homes Inc.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: META.home.title,
    description: META.home.description,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nisit Care Homes Inc. — Where Compassion Meets Excellence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: META.home.title,
    description: META.home.description,
    images: ['/images/og-image.jpg'],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
}

import StickyActionBar from '@/components/navigation/StickyActionBar'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SCHEMA_ORG.organization),
          }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <Analytics />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <StickyActionBar />
        </MotionProvider>
      </body>
    </html>
  )
}
