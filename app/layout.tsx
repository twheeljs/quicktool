import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

import type { Metadata, Viewport } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'QuickTool - Fast Online Tools for Productivity',
    template: '%s – QuickTool',
  },
  description: 'QuickTool is a fast and simple online toolbox for developers and creators. Lightweight tools that work instantly in your browser.',
  applicationName: 'QuickTool',
  generator: 'Next.js',
  keywords: ['developer tools','formatters','converters','generators','JSON','CSV','Base64','UUID','Regex','Diff','Minify'],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'QuickTool',
    title: 'QuickTool',
    description: 'Fast online tools for developers. Lightweight and instant in the browser.',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickTool',
    description: 'Fast online tools for developers. Lightweight and instant in the browser.',
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0d' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;d&&document.documentElement.classList.add('dark');}catch(e){}`,
          }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-white dark:bg-gray-900 border dark:border-gray-800 px-3 py-2 rounded">Skip to content</a>
        <Header />
        <main id="main" className="container py-6">{children}</main>
        <Footer />
        {/* Vercel Analytics */}
        <Analytics />
        {/* Vercel Speed Insights */}
        <SpeedInsights />
      </body>
    </html>
  )
}
