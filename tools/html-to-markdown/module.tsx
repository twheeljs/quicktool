import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HtmlToMarkdown as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'html-to-markdown',
    name: 'HTML to Markdown',
    description: 'Convert HTML to Markdown',
    category: 'data',
    keywords: ['html', 'markdown', 'convert', 'md', 'markup']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert HTML to Markdown format. Paste your HTML code and get clean Markdown
        output. Useful for converting web content to Markdown for documentation, blogs,
        or other platforms that use Markdown formatting.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Convert headings, paragraphs, lists</li>
        <li>Transform links and images</li>
        <li>Handle inline formatting (bold, italic, code)</li>
        <li>Support for tables</li>
        <li>Clean, readable Markdown output</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your HTML code in the input area.</li>
        <li>View the converted Markdown in the output.</li>
        <li>Copy the Markdown for use in your documents.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>HTML:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`<h1>Heading</h1>
<p>This is <strong>bold</strong> text.</p>
<ul>
<li>Item 1</li>
<li>Item 2</li>
</ul>`}</pre>
      <p className="mt-2">Markdown:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`# Heading

This is **bold** text.

- Item 1
- Item 2`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What HTML elements are supported?</strong></p><p>Most common elements including headings, paragraphs, lists, links, images, tables, blockquotes, and inline formatting.</p></div>
      <div><p><strong>What happens to unsupported HTML?</strong></p><p>Unsupported elements are converted to their text content, preserving the information but not the formatting.</p></div>
      <div><p><strong>Is the output GFM compatible?</strong></p><p>Yes, the output is compatible with GitHub Flavored Markdown.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/markdown-to-html">Markdown to HTML</a> - convert Markdown to HTML.</li>
      <li><a className="underline" href="/tools/markdown-preview">Markdown Preview</a> - preview Markdown.</li>
      <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a> - format HTML.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
