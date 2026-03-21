import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsFormatter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'js-formatter',
    name: 'JS Formatter',
    description: 'Pretty‑print JavaScript with basic rules',
    category: 'dev',
    keywords: ['js', 'format', 'code']
  }
}

export const Tool: ToolModule['Tool'] = JsFormatter
function JsFormatter() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>JS Formatter improves the readability of compact JavaScript by adding indentation and line breaks.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Indent blocks around {'{'} and add line breaks after <code>;</code></li>
        <li>Two‑panel UI with Copy, Clear, and Sample</li>
        <li>Runs fully in your browser</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste minified JS on the left.</li>
        <li>Formatted JavaScript appears on the right.</li>
        <li>Copy and continue debugging or reviewing.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`function x(a){if(a){return 1;}else{return 2;}}`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`function x(a) {
  if (a) {
    return 1;
  } else {
    return 2;
  }
}`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Does this parse JS fully?</strong></p><p>It’s a basic formatter, not a full AST‑based pretty‑printer.</p></div>
      <div><p><strong>What about TypeScript?</strong></p><p>It targets generic JavaScript; TypeScript may not format perfectly.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/css-formatter">CSS Formatter</a></li>
      <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a></li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
