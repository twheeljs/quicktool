import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RegexGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'regex-generator',
    name: 'Regex Generator',
    description: 'Build common regular expressions from options',
    category: 'dev',
    keywords: ['regex','generate','pattern','anchors','flags']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Regex Generator helps you compose regular expressions from intuitive options. Instead of memorizing syntax,
        you choose anchors, character classes, and flags, and the tool assembles a working pattern. Copy the final
        <code> /pattern/flags </code> output or a JavaScript snippet in a click.
      </p>
      <p>
        Use it to draft quick validators (usernames, tags, simple tokens) or to bootstrap patterns you can refine later
        in your editor. The generator supports start/end anchors, letters/digits/spaces classes, and the case‑insensitive
        flag.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Toggle anchors (<code>^</code>, <code>$</code>) and flags (<code>i</code>)</li>
        <li>Compose character classes for letters, digits, and spaces</li>
        <li>Optional custom body to paste your own group or quantifier</li>
        <li>Copy as <code>/pattern/flags</code> or as <code>new RegExp()</code> snippet</li>
        <li>Local persistence of pattern and options</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Quickly drafting patterns for form validation</li>
        <li>Testing simple matchers before pasting into code</li>
        <li>Teaching the anatomy of basic regex components</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> everything runs locally in your browser; no data is uploaded.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Toggle start/end anchors if you want to match the whole string.</li>
        <li>Enable character classes such as letters and digits.</li>
        <li>Optionally paste a custom body like <code>{'[A-Za-z0-9_-]{3,16}'}</code>.</li>
        <li>Enable the <code>i</code> flag for case‑insensitive matches.</li>
        <li>Click “Copy Regex” or “Copy as JS” to paste into your project.</li>
        <li>Use “Sample” to prefill a common username pattern.</li>
        <li>Clear to start from a blank slate.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Prefer explicit character sets to avoid unexpected matches.</li>
        <li>Use quantifiers like <code>{'{'}3,16{'}'}</code> to constrain length.</li>
        <li>Test in multiple environments; engine details can vary.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Pattern matches too much</strong> → Add anchors or narrow the class.</li>
        <li><strong>Unexpected errors</strong> → Ensure brackets and braces are balanced.</li>
        <li><strong>Flags not applied</strong> → Confirm the <code>i</code> toggle is on before copying.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Letters and digits</h3>
        <p>Input options: ^, $, letters, digits, <code>i</code> off.</p>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{'/^[A-Za-z0-9]+$/'}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Anchors restrict the match to the entire string; characters limited to letters and digits.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Custom body</h3>
        <p>Input custom body:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`[A-Za-z0-9_-]{3,16}`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{'/^[A-Za-z0-9_-]{3,16}$/'}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">A constrained username pattern between 3 and 16 characters.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this local and safe?</strong></p><p>Yes. All logic runs in your browser.</p></div>
      <div><p><strong>Why does my pattern fail?</strong></p><p>Unbalanced brackets or invalid escapes cause errors; simplify and re‑add parts.</p></div>
      <div><p><strong>Can I add more flags?</strong></p><p>The UI exposes <code>i</code>; you can paste others into the body as needed for your runtime.</p></div>
      <div><p><strong>Does it support lookarounds?</strong></p><p>Yes if your engine does; paste them in the custom body.</p></div>
      <div><p><strong>Why does it match too broadly?</strong></p><p>Add anchors or narrow the class to specific ranges.</p></div>
      <div><p><strong>How do I test it?</strong></p><p>Use the <a className="underline" href="/tools/regex-tester">Regex Tester</a> to try sample inputs.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/regex-tester">Regex Tester</a> — try patterns on real text.</li>
      <li><a className="underline" href="/tools/text-diff">Text Diff</a> — compare outputs before and after changes.</li>
      <li><a className="underline" href="/tools/case-converter">Case Converter</a> — normalize input text for matching.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
