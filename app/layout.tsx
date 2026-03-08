import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'ToolHub',
  description: 'A collection of developer tools',
  metadataBase: new URL('https://toolhub.example.com'),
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
