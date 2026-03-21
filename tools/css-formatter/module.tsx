import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CssFormatter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    description: 'Pretty‑print CSS with basic indentation',
    category: 'dev',
    keywords: ['css', 'format', 'style']
  }
}

export const Tool: ToolModule['Tool'] = CssFormatter
function CssFormatter() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>CSS Formatter cleans up minified or messy CSS into readable blocks with indentation so you can scan selectors and rules quickly.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Indentation after {'{'} and line breaks after <code>;</code></li>
        <li>Two‑panel UI with Copy, Clear, and Sample actions</li>
        <li>Runs locally, no data leaves your browser</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste CSS into the left panel.</li>
        <li>Formatted CSS appears on the right.</li>
        <li>Copy the output for review or quick edits.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`body{color:red}.btn{padding:8px}`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`body {
  color: red;
}

.btn {
  padding: 8px;
}`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Production‑grade?</strong></p><p>This is a lightweight formatter good for quick readability, not a full CSS parser.</p></div>
      <div><p><strong>Large files?</strong></p><p>Large inputs work but may render more slowly in the browser.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a> — pretty‑print markup.</li>
      <li><a className="underline" href="/tools/js-formatter">JS Formatter</a> — format JavaScript for quick review.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
