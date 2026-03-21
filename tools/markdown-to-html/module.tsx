import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { MarkdownToHtml as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'markdown-to-html',
    name: 'Markdown to HTML',
    description: 'Convert Markdown to HTML',
    category: 'data',
    keywords: ['markdown', 'html', 'convert', 'md', 'markup']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert Markdown text to HTML. Paste your Markdown content and get clean,
        formatted HTML output. Supports headings, lists, links, images, code blocks,
        and other common Markdown syntax.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Convert headings (h1-h6)</li>
        <li>Support for inline formatting (bold, italic, code)</li>
        <li>Convert links and images</li>
        <li>Handle ordered and unordered lists</li>
        <li>Code block support</li>
        <li>Live preview</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your Markdown content in the input area.</li>
        <li>View the converted HTML in the output.</li>
        <li>Preview the rendered HTML.</li>
        <li>Copy or download the HTML output.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Markdown:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`# Heading
This is **bold** and *italic* text.

- List item 1
- List item 2`}</pre>
      <p className="mt-2">HTML:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`<h1>Heading</h1>
<p>This is <strong>bold</strong> and <em>italic</em> text.</p>
<ul>
<li>List item 1</li>
<li>List item 2</li>
</ul>`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What Markdown features are supported?</strong></p><p>Basic Markdown including headings, paragraphs, lists, links, images, code, blockquotes, and horizontal rules.</p></div>
      <div><p><strong>Is GitHub Flavored Markdown supported?</strong></p><p>Basic GFM features like code blocks and tables are supported. Advanced features may require additional parsing.</p></div>
      <div><p><strong>Can I customize the HTML output?</strong></p><p>The output is clean HTML that you can style with CSS as needed.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/html-to-markdown">HTML to Markdown</a> - convert HTML to Markdown.</li>
      <li><a className="underline" href="/tools/markdown-preview">Markdown Preview</a> - preview Markdown.</li>
      <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a> - format HTML.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
