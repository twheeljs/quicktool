import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ToolHub',
  description: 'A collection of developer tools',
  metadataBase: new URL('https://toolhub.example.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="container py-4 flex items-center gap-4">
            <a href="/" className="text-xl font-semibold">ToolHub</a>
            <nav className="text-sm text-gray-600">
              <a className="hover:underline" href="/tools/json-viewer">JSON Viewer</a>
              <span className="mx-2">·</span>
              <a className="hover:underline" href="/tools/base64-decode">Base64 Decode</a>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
      </body>
    </html>
  )
}

