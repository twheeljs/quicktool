import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { SerpSnippetGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'serp-snippet-generator',
    name: 'SERP Snippet Generator',
    description: 'Generate SEO-optimized SERP snippets',
    category: 'seo',
    keywords: ['serp', 'snippet', 'seo', 'meta', 'title', 'description']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Create SEO-optimized title tags and meta descriptions that look great in search results.
        This tool helps you craft compelling snippets that improve click-through rates while
        staying within search engine display limits.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Real-time character counting</li>
        <li>Pixel-width simulation for accurate truncation</li>
        <li>Keyword highlighting in preview</li>
        <li>Multiple snippet variations</li>
        <li>Copy-ready HTML output</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your focus keyword.</li>
        <li>Write a compelling title (50-60 characters).</li>
        <li>Create a description (150-160 characters).</li>
        <li>Use the preview to check for truncation.</li>
        <li>Copy the optimized meta tags.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Keyword: "best coffee beans"</p>
      <p>Title:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Best Coffee Beans 2024: Top Picks for Every Taste`}</pre>
      <p>Description:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Discover the best coffee beans for espresso, pour-over, and cold brew. Expert reviews and buying guide to help you find your perfect roast.`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why 60 characters for title?</strong></p><p>Google typically shows about 50-60 characters before truncating. Keeping within this limit ensures your full title is visible.</p></div>
      <div><p><strong>Should I include my keyword in the title?</strong></p><p>Yes, placing your primary keyword near the beginning of the title can help both users and search engines understand your page.</p></div>
      <div><p><strong>What makes a good meta description?</strong></p><p>A compelling description includes your keyword, a clear value proposition, and a call-to-action. Keep it natural and avoid keyword stuffing.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/meta-tag-preview">Meta Tag Preview</a> - preview search appearance.</li>
      <li><a className="underline" href="/tools/keyword-density">Keyword Density</a> - check keyword usage.</li>
      <li><a className="underline" href="/tools/slug-generator">Slug Generator</a> - create URL-friendly slugs.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
