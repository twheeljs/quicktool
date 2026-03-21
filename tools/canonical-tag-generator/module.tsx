import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CanonicalTagGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'canonical-tag-generator',
    name: 'Canonical Tag Generator',
    description: 'Generate canonical tags for duplicate content',
    category: 'seo',
    keywords: ['canonical', 'tag', 'seo', 'duplicate', 'content']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Generate canonical link tags to specify the preferred version of a web page.
        Canonical tags help prevent duplicate content issues and consolidate link equity
        by telling search engines which URL is the authoritative source.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Simple canonical URL input</li>
        <li>Multiple format outputs (HTML, HTTP header)</li>
        <li>Copy-ready code snippets</li>
        <li>Best practices guidance</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter the canonical (preferred) URL for your page.</li>
        <li>Copy the generated link tag.</li>
        <li>Add it to the head section of duplicate pages.</li>
        <li>Or use the HTTP header for non-HTML resources.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Canonical URL:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`https://example.com/products/coffee-beans`}</pre>
      <p>Generated tag:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`<link rel="canonical" href="https://example.com/products/coffee-beans" />`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>When should I use canonical tags?</strong></p><p>Use them when you have similar or identical content accessible through multiple URLs, such as with parameters, session IDs, or print versions.</p></div>
      <div><p><strong>Should canonical URLs be absolute or relative?</strong></p><p>Use absolute URLs including the protocol (https://) for best compatibility across all search engines.</p></div>
      <div><p><strong>Can I have multiple canonical tags?</strong></p><p>No, each page should have only one canonical tag pointing to a single URL.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/redirect-checker">Redirect Checker</a> - check URL redirects.</li>
      <li><a className="underline" href="/tools/sitemap-generator">Sitemap Generator</a> - generate XML sitemaps.</li>
      <li><a className="underline" href="/tools/robots-txt-generator">Robots.txt Generator</a> - control crawler access.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
