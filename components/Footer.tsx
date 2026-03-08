import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-12 border-t dark:border-gray-800">
      <div className="container py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          {/** unified link styling */}
          {/** Avoid creating a new component; use a shared class string */}
          {/** eslint-disable-next-line react/jsx-no-undef */}
          <div className="font-semibold mb-3">Product</div>
          <ul className="space-y-2">
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/">All tools</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/categories/json">JSON tools</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/categories/text">Text tools</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/categories/dev">Dev tools</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Resources</div>
          <ul className="space-y-2">
            {/* <li><a className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="https://github.com/twheeljs/toolhub" target="_blank" rel="noreferrer">GitHub</a></li> */}
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/faq">FAQ</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/changelog">Changelog</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/report-issue">Report an issue</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Legal</div>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/privacy">Privacy</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/terms">Terms</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Sitemap</div>
          <ul className="space-y-2">
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/tools/json-viewer">JSON Viewer</Link></li>
            <li><Link className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors" href="/tools/base64-decode">Base64 Decode</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t dark:border-gray-800">
        <div className="container py-4 text-xs text-gray-600 dark:text-gray-400 flex items-center justify-between">
          <div>© {new Date().getFullYear()} QuickTool</div>
          <Link href="/report-issue" className="text-gray-700 hover:text-gray-900 underline-offset-4 hover:underline dark:text-gray-300 dark:hover:text-gray-100 transition-colors">Report an issue</Link>
        </div>
      </div>
    </footer>
  )
}
