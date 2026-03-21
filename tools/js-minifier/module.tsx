import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsMinifier as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'js-minifier', name: 'JS Minifier', description: 'Minify JavaScript (naïve) for quick use', category: 'dev', keywords: ['js','minify','optimize','compress'] } }

function Description() {
  return (
    <div>
      <p>
        The JS Minifier removes comments and collapses whitespace in a simple, fast way. It’s intended for small
        examples and quick sharing—not production bundling.
      </p>
      <p>
        You can toggle removal of line and block comments and control whitespace collapsing.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Strip <code>//</code> and <code>/* */</code> comments</li>
        <li>Collapse multiple spaces and newlines</li>
        <li>Copy minified code with one click</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Sharing compact code samples</li>
        <li>Testing payload differences</li>
        <li>Embedding snippets in HTML</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> minification runs locally in your browser.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste JavaScript in the left panel.</li>
        <li>Toggle removal of line and block comments.</li>
        <li>Enable whitespace collapsing if desired.</li>
        <li>Review the output and click “Copy Output”.</li>
        <li>Use “Sample” to try a demo snippet.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Do not use for production; use a bundler/minifier.</li>
        <li>Beware of regex literals that may resemble comments.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Code breaks</strong> → Disable comment stripping and verify regexes/strings.</li>
        <li><strong>No change</strong> → Input already compact; add comments to test.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: Remove comments</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`// comment\nfunction add(a, b) {\n  /* sum two numbers */\n  return a + b;\n}`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`function add(a,b){return a+b}`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is it local?</strong></p><p>Yes. Runs in your browser only.</p></div>
      <div><p><strong>Is it safe for production?</strong></p><p>No. It’s a naïve pass; use a real minifier for production.</p></div>
      <div><p><strong>Why did a regex break?</strong></p><p>Comment stripping can misinterpret some patterns; disable it if issues arise.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/js-formatter">JS Formatter</a> — pretty‑print code.</li>
      <li><a className="underline" href="/tools/html-minifier">HTML Minifier</a> — compress markup.</li>
      <li><a className="underline" href="/tools/css-minifier">CSS Minifier</a> — compress styles.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
