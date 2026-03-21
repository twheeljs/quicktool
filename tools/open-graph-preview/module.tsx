import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { OpenGraphPreview as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'open-graph-preview',
    name: 'Open Graph Preview',
    description: 'Preview Open Graph tags for social sharing',
    category: 'seo',
    keywords: ['opengraph', 'preview', 'social', 'facebook', 'sharing']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Preview how your page will appear when shared on Facebook, LinkedIn, and other platforms
        that support Open Graph meta tags. Optimize your og:title, og:description, and og:image
        for maximum engagement and click-through rates.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Real-time Facebook/LinkedIn card preview</li>
        <li>Image dimension recommendations</li>
        <li>Copy-ready Open Graph meta tags</li>
        <li>Character count guidance for optimal display</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your og:title (recommended: 40-60 characters).</li>
        <li>Add og:description (recommended: 150-200 characters).</li>
        <li>Provide an og:image URL (recommended: 1200x630 pixels).</li>
        <li>Enter your page URL.</li>
        <li>Preview the card and copy the generated meta tags.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Open Graph tags:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`<meta property="og:title" content="10 Tips for Better Coffee" />
<meta property="og:description" content="Learn how to brew the perfect cup of coffee with these expert tips from professional baristas." />
<meta property="og:image" content="https://example.com/coffee-tips.jpg" />
<meta property="og:url" content="https://example.com/coffee-tips" />`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is Open Graph?</strong></p><p>Open Graph is a protocol that enables any web page to become a rich object in a social graph. It's used by Facebook, LinkedIn, and others.</p></div>
      <div><p><strong>What image size should I use?</strong></p><p>1200x630 pixels is recommended for best display across all platforms.</p></div>
      <div><p><strong>Why isn't my image showing?</strong></p><p>Ensure your image URL is publicly accessible and uses HTTPS. Some platforms may cache images.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/meta-tag-preview">Meta Tag Preview</a> - preview Google search appearance.</li>
      <li><a className="underline" href="/tools/twitter-card-preview">Twitter Card Preview</a> - preview Twitter card appearance.</li>
      <li><a className="underline" href="/tools/utm-builder">UTM Builder</a> - build tracking URLs.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
