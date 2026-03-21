import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HtmlFormatter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    description: 'Pretty‑print HTML with basic indentation',
    category: 'dev',
    keywords: ['html', 'format', 'markup']
  }
}

export const Tool: ToolModule['Tool'] = HtmlFormatter
function HtmlFormatter() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>HTML Formatter inserts sensible line breaks and indentation to make dense markup easier to scan and debug.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Indent nested elements and place tags on new lines</li>
        <li>Two‑panel UI with Copy, Clear, and Sample</li>
        <li>All processing occurs locally in your browser</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste HTML in the left panel.</li>
        <li>Formatted HTML appears on the right.</li>
        <li>Copy the output for review or sharing.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`<div><span>Hello</span><b>World</b></div>`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`<div>
  <span>Hello</span>
  <b>World</b>
</div>`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this a full HTML parser?</strong></p><p>No, it is a lightweight formatter designed for readability.</p></div>
      <div><p><strong>Does it minify?</strong></p><p>This tool pretty‑prints; for minification consider a dedicated minifier.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/css-formatter">CSS Formatter</a></li>
      <li><a className="underline" href="/tools/js-formatter">JS Formatter</a></li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
