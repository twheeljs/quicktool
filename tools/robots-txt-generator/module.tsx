import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RobotsTxtGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    description: 'Generate robots.txt for your website',
    category: 'seo',
    keywords: ['robots', 'txt', 'crawler', 'seo', 'spider', 'bot']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Generate a robots.txt file to control how search engine crawlers access your website.
        Create rules for different user agents, set crawl delays, and specify sitemap locations
        with an easy-to-use interface.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Visual rule builder for robots.txt</li>
        <li>Support for multiple user agents</li>
        <li>Crawl-delay configuration</li>
        <li>Sitemap URL specification</li>
        <li>Preview generated file in real-time</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Select a user agent (or use * for all bots).</li>
        <li>Add paths to allow or disallow.</li>
        <li>Optionally set crawl delay.</li>
        <li>Add your sitemap URL.</li>
        <li>Copy the generated robots.txt to your server root.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example robots.txt</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`User-agent: *
Disallow: /admin/
Disallow: /private/
Allow: /

Sitemap: https://example.com/sitemap.xml`}</pre>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">This allows all bots to crawl the site except for /admin/ and /private/ directories.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Where should I place robots.txt?</strong></p><p>Upload it to the root directory of your domain (e.g., https://example.com/robots.txt).</p></div>
      <div><p><strong>Will robots.txt block pages from being indexed?</strong></p><p>No, it only controls crawling. Use noindex meta tags to prevent indexing.</p></div>
      <div><p><strong>What does User-agent: * mean?</strong></p><p>It applies the rules to all crawlers. You can specify individual bots like Googlebot.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sitemap-generator">Sitemap Generator</a> - generate XML sitemaps.</li>
      <li><a className="underline" href="/tools/redirect-checker">Redirect Checker</a> - check URL redirects.</li>
      <li><a className="underline" href="/tools/canonical-tag-generator">Canonical Tag Generator</a> - handle duplicate content.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
