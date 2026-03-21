import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HtmlMinifier as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'html-minifier', name: 'HTML Minifier', description: 'Minify HTML by removing comments and spaces', category: 'dev', keywords: ['html','minify','optimize','compress'] } }

function Description() {
  return (
    <div>
      <p>
        The HTML Minifier compresses markup by removing comments, collapsing whitespace, and trimming gaps between
        tags. Use it to shrink payloads for quick tests or to inspect how much space comments and line breaks consume.
      </p>
      <p>
        This lightweight minifier runs entirely in your browser and is suitable for small snippets and prototypes.
        For production bundling, pair it with build‑time tools.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Remove <code>&lt;!-- comments --&gt;</code></li>
        <li>Collapse multiple spaces and newlines</li>
        <li>Strip gaps between tags (<code>&gt; &lt;</code> → <code>&gt;&lt;</code>)</li>
        <li>Options to keep comments and preserve spaces</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Sharing compact code samples</li>
        <li>Testing HTML payload sizes</li>
        <li>Cleaning markup before embedding</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> minification happens locally in your browser; no uploads.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste HTML in the left panel.</li>
        <li>Toggle options like “Remove comments” and “Collapse whitespace”.</li>
        <li>Review the minified output on the right.</li>
        <li>Click “Copy Output” to copy the minified HTML.</li>
        <li>Use “Sample” to load an example snippet.</li>
        <li>Click “Clear” to reset.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Keep comments when they contain licenses or metadata you need.</li>
        <li>Whitespace can be significant in preformatted blocks—verify rendering.</li>
        <li>Pair with the CSS/JS minifiers for inline assets.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Output breaks layout</strong> → Disable aggressive whitespace collapse.</li>
        <li><strong>Lost important comments</strong> → Turn off “Remove comments”.</li>
        <li><strong>Nothing changes</strong> → Input may already be compact; add line breaks to test.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Comments and spaces</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`<div>  Hello <!-- comment --> world </div>`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`<div>Hello world</div>`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Comments removed and spaces collapsed.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Tag gaps</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`<span> A </span> <span> B </span>`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`<span> A </span><span> B </span>`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Inter‑tag spaces removed (<code>&gt;&lt;</code> preserved).</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this safe and local?</strong></p><p>Yes. Everything runs in your browser.</p></div>
      <div><p><strong>Why did formatting disappear?</strong></p><p>Minification collapses whitespace; disable it for preformatted content.</p></div>
      <div><p><strong>Can I keep specific comments?</strong></p><p>Enable “Keep comments”; for fine control, retain comments before pasting.</p></div>
      <div><p><strong>Does it minify inline JS/CSS?</strong></p><p>Only basic whitespace reductions. Use dedicated minifiers for thorough compression.</p></div>
      <div><p><strong>Production usage?</strong></p><p>Use build tools; this is best for quick tests and snippets.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/css-minifier">CSS Minifier</a> — compress styles.</li>
      <li><a className="underline" href="/tools/js-minifier">JS Minifier</a> — shrink scripts (naïve).</li>
      <li><a className="underline" href="/tools/html-formatter">HTML Formatter</a> — pretty‑print markup.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
