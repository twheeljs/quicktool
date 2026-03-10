import Link from 'next/link'
import ToolDirectory from '@/components/home/ToolDirectory'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section aria-labelledby="hero-title" className="text-center">
        <h1 id="hero-title" className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          QuickTool: <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">Fast Online Tools</span>
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Fast Online Tools for Productivity</p>
        <p className="mt-2 text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          QuickTool is a fast and simple online toolbox for developers and creators. It provides a growing collection of lightweight tools that work instantly in the browser.
        </p>
        <div className="mt-4 text-xs text-gray-600 dark:text-gray-400">Runs locally in your browser where possible. No sign‑up.</div>
        <div className="mt-4 flex items-center justify-center gap-3 text-sm flex-wrap">
          <Link href="#directory" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Browse all tools</Link>
          <span aria-hidden>•</span>
          <Link href="/categories/json" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">JSON</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/text" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Text</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/encoding" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Encoding</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/web" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Web</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/color" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Color</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/data" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Data</Link>
          <span aria-hidden>·</span>
          <Link href="/categories/dev" className="underline underline-offset-4 hover:text-gray-900 dark:hover:text-gray-100">Dev</Link>
        </div>
      </section>

      <Separator className="my-2" />

      {/* Directory with search, filters, grid */}
      <section id="directory" aria-labelledby="directory-title">
        <h2 id="directory-title" className="sr-only">Tool directory</h2>
        <ToolDirectory />
      </section>

      {/* Content cards (dark‑mode friendly) */}
      <section aria-labelledby="seo-title" className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Why QuickTool Helps You Ship Faster</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Consistent UI, fast workflows, and privacy by default.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
            <p>
              QuickTool unifies essential <Link className="underline underline-offset-4" href="/categories/json">JSON utilities</Link>, practical <Link className="underline underline-offset-4" href="/categories/text">text helpers</Link>, and targeted <Link className="underline underline-offset-4" href="/categories/web">web/dev tools</Link>—plus <Link className="underline underline-offset-4" href="/categories/encoding">encoding</Link>, <Link className="underline underline-offset-4" href="/categories/color">color</Link>, and <Link className="underline underline-offset-4" href="/categories/data">data</Link> converters.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Format, minify, diff, and validate JSON for quick debugging.</li>
              <li>Encode/decode URLs, Base64, HTML, and Unicode safely.</li>
              <li>Parse URLs, headers, and user‑agents with clear, actionable output.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Popular Starting Points</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Jump into commonly used tools.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 dark:text-gray-300">
            <ul className="space-y-2">
              <li><Link className="underline underline-offset-4" href="/tools/json-viewer">JSON Viewer</Link> — inspect and navigate large JSON documents.</li>
              <li><Link className="underline underline-offset-4" href="/tools/url-parser">URL Parser</Link> — inspect components and query params.</li>
              <li><Link className="underline underline-offset-4" href="/tools/color-contrast-checker">Contrast Checker</Link> — check AA/AAA contrast quickly.</li>
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
