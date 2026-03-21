import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { MetaTagPreview as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'meta-tag-preview',
    name: 'Meta Tag Preview',
    description: 'Preview how your page appears in search results',
    category: 'seo',
    keywords: ['meta', 'preview', 'serp', 'seo', 'search']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        The Meta Tag Preview tool shows how your page might appear in Google search results.
        Enter your title, description, and URL to see a realistic SERP preview that helps you
        optimize for click-through rates and search visibility.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Real-time Google SERP preview simulation</li>
        <li>Character count indicators for title and description</li>
        <li>Warning when content exceeds recommended lengths</li>
        <li>Local persistence for your drafts</li>
        <li>Copy optimized meta tags with one click</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your page title (recommended: 50-60 characters).</li>
        <li>Add a meta description (recommended: 150-160 characters).</li>
        <li>Input your page URL for the preview.</li>
        <li>Watch the SERP preview update in real-time.</li>
        <li>Copy the generated meta tags to your HTML.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Title:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Best Coffee Shops in Seattle - Local Guide 2024`}</pre>
      <p>Description:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Discover the top-rated coffee shops in Seattle. From cozy cafes to artisan roasters, find your perfect cup of coffee in the Emerald City.`}</pre>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">This creates an optimized SERP snippet that fits within Google's display limits.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why does my title get truncated?</strong></p><p>Google typically shows 50-60 characters. Keep your most important keywords at the beginning.</p></div>
      <div><p><strong>What is the ideal description length?</strong></p><p>150-160 characters is recommended. Longer descriptions may be truncated in search results.</p></div>
      <div><p><strong>Does this guarantee how Google will display my page?</strong></p><p>No, Google may rewrite your meta tags based on user queries. This is a preview, not a guarantee.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/open-graph-preview">Open Graph Preview</a> - preview social sharing appearance.</li>
      <li><a className="underline" href="/tools/twitter-card-preview">Twitter Card Preview</a> - preview Twitter card appearance.</li>
      <li><a className="underline" href="/tools/serp-snippet-generator">SERP Snippet Generator</a> - generate SEO-optimized snippets.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
