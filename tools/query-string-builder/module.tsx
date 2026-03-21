import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { QueryStringBuilder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'query-string-builder', name: 'Query String Builder', description: 'Build query strings from key–value pairs', category: 'dev', keywords: ['query','build','params','compose','url'] } }

function Description() {
  return (
    <div>
      <p>
        The Query String Builder lets you compose valid query strings from a set of key–value pairs. It appends keys in
        order and handles repeated keys, producing a copy‑ready <code>?a=1&amp;b=2</code> string.
      </p>
      <p>
        Use it when crafting links for campaigns, debugging API calls, or generating test URLs. Everything runs in your
        browser for instant feedback.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Add unlimited rows for parameters</li>
        <li>Preserves repeated keys for multi‑value params</li>
        <li>Copy the result with one click</li>
        <li>Local persistence of your last set of rows</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Composing UTM tags for marketing links</li>
        <li>Assembling query parameters for API requests</li>
        <li>Testing route handling with controlled inputs</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> all data stays in your browser; nothing is uploaded.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Click “Add Row” to insert key–value pairs.</li>
        <li>Type a key and value in each row.</li>
        <li>Click “Sample” to load a common UTM set.</li>
        <li>Review the generated string below.</li>
        <li>Click “Copy Output” to copy the <code>?query</code> string.</li>
        <li>Use “Clear” to reset to an empty template.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Leave the key empty to omit a row.</li>
        <li>Repeat keys for multi‑value parameters like <code>tag</code>.</li>
        <li>Use the encoder to percent‑encode special characters.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Empty output</strong> → All keys are blank; fill at least one key.</li>
        <li><strong>Unexpected characters</strong> → Percent‑encode values if the target system requires it.</li>
        <li><strong>Order sensitive</strong> → Add rows in the desired order; the tool appends in sequence.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Basic build</h3>
        <p>Rows:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`a = 1\nb = 2`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`?a=1&b=2`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Two rows produce a simple query string.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Repeated keys</h3>
        <p>Rows:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`tag = a\ntag = b`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`?tag=a&tag=b`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Repeated keys are appended to represent multi‑value parameters.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is everything local?</strong></p><p>Yes. The builder runs entirely in your browser.</p></div>
      <div><p><strong>Why is the output empty?</strong></p><p>No rows have keys. Add at least one key to generate output.</p></div>
      <div><p><strong>How do I encode values?</strong></p><p>Use the <a className="underline" href="/tools/url-encoder">URL Encoder</a> for special characters before pasting values.</p></div>
      <div><p><strong>Does order matter?</strong></p><p>Yes. The builder appends rows in the order they appear.</p></div>
      <div><p><strong>Can I add duplicate keys?</strong></p><p>Yes. It’s common for list‑style params; receiving systems should aggregate them.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/query-string-parser">Query String Parser</a> — parse strings back into JSON.</li>
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> — view full URL structure.</li>
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> — percent‑encode values.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
