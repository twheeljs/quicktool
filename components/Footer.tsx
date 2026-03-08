import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-12 border-t dark:border-gray-800">
      <div className="container py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-semibold mb-3">Product</div>
          <ul className="space-y-2">
            <li><Link href="/">All tools</Link></li>
            <li><Link href="/categories/json">JSON tools</Link></li>
            <li><Link href="/categories/text">Text tools</Link></li>
            <li><Link href="/categories/dev">Dev tools</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Resources</div>
          <ul className="space-y-2">
            <li><a href="https://github.com/twheeljs/toolhub" target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Legal</div>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><Link className="hover:underline" href="/privacy">Privacy</Link></li>
            <li><Link className="hover:underline" href="/terms">Terms</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Sitemap</div>
          <ul className="space-y-2">
            <li><Link href="/tools/json-viewer">JSON Viewer</Link></li>
            <li><Link href="/tools/base64-decode">Base64 Decode</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t dark:border-gray-800">
        <div className="container py-4 text-xs text-gray-600 dark:text-gray-400 flex items-center justify-between">
          <div>© {new Date().getFullYear()} ToolHub</div>
          <a href="https://github.com/twheeljs/toolhub/issues" target="_blank" rel="noreferrer" className="hover:underline">Report an issue</a>
        </div>
      </div>
    </footer>
  )
}
