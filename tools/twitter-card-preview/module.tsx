import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TwitterCardPreview as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'twitter-card-preview',
    name: 'Twitter Card Preview',
    description: 'Preview Twitter card appearance',
    category: 'seo',
    keywords: ['twitter', 'card', 'preview', 'social', 'x']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Preview how your page will appear when shared on Twitter/X. See how your summary card
        or large image card will display, and generate the necessary meta tags for optimal
        social media presence.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Preview summary and large image card types</li>
        <li>Real-time card rendering simulation</li>
        <li>Copy-ready Twitter Card meta tags</li>
        <li>Image size recommendations</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Choose card type (summary or summary_large_image).</li>
        <li>Enter your title (recommended: 70 characters max).</li>
        <li>Add description (recommended: 200 characters max).</li>
        <li>Provide an image URL (recommended: 1200x600 for large cards).</li>
        <li>Copy the generated meta tags to your HTML.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Twitter Card tags:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="10 Tips for Better Coffee" />
<meta name="twitter:description" content="Expert barista tips for brewing the perfect cup." />
<meta name="twitter:image" content="https://example.com/coffee.jpg" />`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is a Twitter Card?</strong></p><p>Twitter Cards allow you to attach rich media to tweets that link to your content, making your links more engaging.</p></div>
      <div><p><strong>Summary vs Summary Large Image?</strong></p><p>Summary shows a small thumbnail on the right. Summary Large Image shows a prominent image above the title and description.</p></div>
      <div><p><strong>How long until changes appear?</strong></p><p>Twitter caches cards. Use the Twitter Card Validator to refresh and test your cards.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/open-graph-preview">Open Graph Preview</a> - preview Facebook/LinkedIn sharing.</li>
      <li><a className="underline" href="/tools/meta-tag-preview">Meta Tag Preview</a> - preview Google search appearance.</li>
      <li><a className="underline" href="/tools/utm-builder">UTM Builder</a> - build tracking URLs.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
