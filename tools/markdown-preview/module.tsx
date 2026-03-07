import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { MarkdownPreview as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'markdown-preview',
    name: 'Markdown Preview',
    description: 'Preview Markdown with a lightweight, safe renderer',
    category: 'dev',
    keywords: ['markdown', 'preview', 'md']
  }
}

export const Tool: ToolModule['Tool'] = MarkdownPreview
function MarkdownPreview() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Preview Markdown with a safe in‑browser renderer that escapes raw HTML and supports common syntax.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Headings, emphasis, code, and links</li>
      <li>Two‑panel edit/preview layout</li>
      <li>Local persistence</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Write Markdown in the left editor.</li>
      <li>See the rendered preview on the right.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>“# Title” renders as an H1, and backticks render inline code.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Is HTML allowed?</strong></p><p>HTML is escaped for safety; this focuses on Markdown only.</p></div>
    <div><p><strong>Syntax coverage?</strong></p><p>Common syntax is supported; complex tables are not.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a> — inspect generated markup.</li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
