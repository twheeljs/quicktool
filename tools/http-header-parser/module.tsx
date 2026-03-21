import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HttpHeaderParser as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return { slug: 'http-header-parser', name: 'HTTP Header Parser', description: 'Parse raw HTTP headers into a list', category: 'dev', keywords: ['http','headers','parse','request','response'] }
}

function Description() {
  return (
    <div>
      <p>
        The HTTP Header Parser converts raw header blocks into a structured list that’s easy to scan, copy, and reuse.
        Paste headers from cURL, Postman, browser devtools, or server logs and the tool will normalize names and combine
        duplicates if you want. This is useful for debugging caching, cookies, authentication, and content negotiation.
      </p>
      <p>
        You can choose to lowercase names for consistency and merge duplicates into a comma‑separated value as allowed by
        the HTTP specification. Everything runs locally in your browser—safe for everyday debugging snippets.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Fast parsing of <code>Header: Value</code> lines, tolerant to spacing</li>
        <li>Options to lowercase names and merge duplicates</li>
        <li>Copy output JSON or just header names</li>
        <li>Empty and error states that guide you to valid input</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging cache behavior with <code>Cache-Control</code> and <code>ETag</code></li>
        <li>Inspecting cookies and <code>Set-Cookie</code> attributes</li>
        <li>Checking content types, encodings, and languages</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> everything runs in your browser; do not paste sensitive tokens you wouldn’t keep on your own device.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste raw headers into the left input panel.</li>
        <li>Toggle “Lowercase names” and “Merge duplicates” as needed.</li>
        <li>Review the JSON list on the right for correctness.</li>
        <li>Click “Copy Output” to copy the parsed headers.</li>
        <li>Use “Copy Names” to copy only header names for allowlists.</li>
        <li>Use “Sample” to load example headers and verify behavior.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Trim noise like leading status lines; the parser expects <code>Header: Value</code> per line.</li>
        <li>Some headers are not mergeable (<code>Set-Cookie</code>); disable merging if accuracy matters.</li>
        <li>Lowercasing helps when comparing across systems with different casing styles.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Output is empty</strong> → Ensure each line contains a colon separating name and value.</li>
        <li><strong>Values collapsed unexpectedly</strong> → Turn off “Merge duplicates” to keep lines separate.</li>
        <li><strong>Names look inconsistent</strong> → Enable “Lowercase names” for consistency.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Simple parse</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`Content-Type: application/json\nCache-Control: no-cache`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`[
  { "name": "content-type", "value": "application/json" },
  { "name": "cache-control", "value": "no-cache" }
]`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Lowercasing is enabled, so names are normalized for comparisons.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Merge duplicates</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`Accept: text/html\nAccept: application/json`}</pre>
        <p>Output (merge on):</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`[
  { "name": "accept", "value": "text/html, application/json" }
]`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Duplicate names are collapsed into a single comma‑separated value.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this local and safe?</strong></p><p>Yes. The parser runs entirely in your browser; no data leaves your device.</p></div>
      <div><p><strong>Why is my output empty?</strong></p><p>Lines without a colon are ignored. Ensure each line is <code>Name: Value</code>.</p></div>
      <div><p><strong>Should I merge duplicates?</strong></p><p>It depends. Many headers can be merged, but <code>Set-Cookie</code> should usually remain separate.</p></div>
      <div><p><strong>Can I copy only header names?</strong></p><p>Yes. Use “Copy Names” to copy a newline‑separated list for whitelists or documentation.</p></div>
      <div><p><strong>Will it handle large blocks?</strong></p><p>Yes. Parsing is lightweight; rendering very large outputs may take a moment.</p></div>
      <div><p><strong>Does casing matter?</strong></p><p>HTTP/1.1 treats names as case‑insensitive. Lowercasing helps when diffing across systems.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> — inspect components and query strings.</li>
      <li><a className="underline" href="/tools/query-string-parser">Query String Parser</a> — convert <code>a=1&amp;b=2</code> to JSON.</li>
      <li><a className="underline" href="/tools/query-string-builder">Query String Builder</a> — compose query strings safely.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
