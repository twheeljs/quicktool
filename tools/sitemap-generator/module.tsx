import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { SitemapGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'sitemap-generator',
    name: 'Sitemap Generator',
    description: 'Generate XML sitemaps for SEO',
    category: 'seo',
    keywords: ['sitemap', 'xml', 'seo', 'search', 'crawler']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Generate XML sitemaps to help search engines discover and index your website pages.
        Add URLs, set priorities and change frequencies, and download a properly formatted
        sitemap.xml file for your website.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Add multiple URLs with priorities</li>
        <li>Set change frequency for each page</li>
        <li>Last modification date support</li>
        <li>Valid XML sitemap format</li>
        <li>Download or copy generated sitemap</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your website base URL.</li>
        <li>Add individual page URLs or paths.</li>
        <li>Set priority (0.0-1.0) for each URL.</li>
        <li>Choose change frequency.</li>
        <li>Download or copy the generated sitemap.xml.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example sitemap.xml</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <priority>1.0</priority>
    <changefreq>daily</changefreq>
  </url>
  <url>
    <loc>https://example.com/about</loc>
    <priority>0.8</priority>
    <changefreq>monthly</changefreq>
  </url>
</urlset>`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Where should I put the sitemap?</strong></p><p>Upload it to your website root (e.g., https://example.com/sitemap.xml) and reference it in robots.txt.</p></div>
      <div><p><strong>What priority should I use?</strong></p><p>Priority ranges from 0.0 to 1.0. Use 1.0 for your homepage and important pages, 0.5-0.8 for others.</p></div>
      <div><p><strong>How many URLs can a sitemap contain?</strong></p><p>A single sitemap can have up to 50,000 URLs and be 50MB uncompressed. For larger sites, use sitemap index files.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/robots-txt-generator">Robots.txt Generator</a> - generate robots.txt.</li>
      <li><a className="underline" href="/tools/canonical-tag-generator">Canonical Tag Generator</a> - handle duplicate content.</li>
      <li><a className="underline" href="/tools/redirect-checker">Redirect Checker</a> - check URL redirects.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
