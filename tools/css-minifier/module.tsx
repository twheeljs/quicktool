import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CssMinifier as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'css-minifier', name: 'CSS Minifier', description: 'Minify CSS by removing comments and spaces', category: 'dev', keywords: ['css','minify','optimize','compress'] } }

function Description() {
  return (
    <div>
      <p>
        The CSS Minifier compresses styles by stripping comments and collapsing unnecessary whitespace. It’s ideal for
        quick snippets and experiments.
      </p>
      <p>
        You can choose to preserve the first comment (often used for licenses) and tune whitespace behavior.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Remove block comments</li>
        <li>Collapse whitespace around punctuation</li>
        <li>Option to preserve the first comment</li>
        <li>Local, fast, and safe</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Sharing compact style snippets</li>
        <li>Testing stylesheet size differences</li>
        <li>Embedding styles in HTML</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> processing runs in your browser only.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste CSS in the left panel.</li>
        <li>Toggle “Preserve first comment” as needed.</li>
        <li>Review minified output and copy when ready.</li>
        <li>Use “Sample” to load a demo snippet.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Keep license headers by preserving the first comment.</li>
        <li>Verify rendering if whitespace is significant in values.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Output seems broken</strong> → This is a naïve minifier; avoid production use.</li>
        <li><strong>Comments needed</strong> → Enable preservation of the first comment.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: Whitespaces</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`.btn {  color: red;   padding: 0; }`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`.btn{color:red;padding:0}`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Local and safe?</strong></p><p>Yes. Runs in your browser.</p></div>
      <div><p><strong>Production ready?</strong></p><p>No. Use build tools for robust minification.</p></div>
      <div><p><strong>How to keep license?</strong></p><p>Enable “Preserve first comment”.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/html-minifier">HTML Minifier</a> — compress markup.</li>
      <li><a className="underline" href="/tools/js-minifier">JS Minifier</a> — shrink scripts.</li>
      <li><a className="underline" href="/tools/css-formatter">CSS Formatter</a> — pretty‑print styles.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
