import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RedirectChecker as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'redirect-checker',
    name: 'Redirect Checker',
    description: 'Check URL redirects and status codes',
    category: 'seo',
    keywords: ['redirect', 'url', 'status', 'http', '301', '302']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Analyze URL redirect chains and HTTP status codes. See where a URL redirects,
        how many hops it takes, and what status codes are returned. Essential for
        SEO auditing and troubleshooting redirect issues.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Follow redirect chains</li>
        <li>Display all HTTP status codes</li>
        <li>Show final destination URL</li>
        <li>Count redirect hops</li>
        <li>Response time measurement</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter the URL you want to check.</li>
        <li>Click "Check Redirects" to analyze.</li>
        <li>View the redirect chain and status codes.</li>
        <li>See the final destination URL.</li>
      </ol>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Note: Due to browser security restrictions, some redirects may not be traceable. Use a server-side tool for complete analysis.</p>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example Result</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`Redirect Chain:
1. http://example.com/old (301)
   |
2. https://example.com/old (301)
   |
3. https://example.com/new (200)

Total hops: 2
Final URL: https://example.com/new`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is a 301 redirect?</strong></p><p>A 301 is a permanent redirect that passes most link equity to the destination. Use for permanently moved pages.</p></div>
      <div><p><strong>What is a 302 redirect?</strong></p><p>A 302 is a temporary redirect. Search engines may not pass link equity. Use for temporary moves.</p></div>
      <div><p><strong>Why can't I see some redirects?</strong></p><p>Browser CORS policies may prevent following some redirects. This tool shows what's accessible from the browser.</p></div>
      <div><p><strong>How many redirects is too many?</strong></p><p>Google recommends no more than 3-4 redirects in a chain to ensure efficient crawling.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> - analyze URL components.</li>
      <li><a className="underline" href="/tools/canonical-tag-generator">Canonical Tag Generator</a> - handle duplicate content.</li>
      <li><a className="underline" href="/tools/http-header-parser">HTTP Header Parser</a> - parse HTTP headers.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
