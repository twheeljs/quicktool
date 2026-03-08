import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ToolHub',
    template: '%s – ToolHub',
  },
  description: 'Free, fast, privacy-friendly developer utilities (formatters, converters, generators) in one place.',
  applicationName: 'ToolHub',
  generator: 'Next.js',
  keywords: ['developer tools','formatters','converters','generators','JSON','CSV','Base64','UUID','Regex','Diff','Minify'],
  openGraph: {
    type: 'website',
    siteName: 'ToolHub',
    title: 'ToolHub',
    description: 'Free, fast, privacy-friendly developer utilities in one place.',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolHub',
    description: 'Free, fast, privacy-friendly developer utilities in one place.',
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/icon.svg',
  },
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
      </body>
    </html>
  )
}
