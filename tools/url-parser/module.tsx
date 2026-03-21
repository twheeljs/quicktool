import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UrlParser as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'url-parser', name: 'URL Parser', description: 'Inspect URL components and query params', category: 'dev', keywords: ['url','parse','query','params','uri','components'] } }

function Description() {
  return (
    <div>
      <p>
        The URL Parser helps you quickly analyze a full URL and break it into well‑labeled parts: protocol, host,
        path, query string, and fragment. Use it to verify links, debug redirects, or inspect query parameters before
        sending requests. The tool shows a structured JSON view that mirrors what browsers parse via the <code>URL</code>
        interface.
      </p>
      <p>
        It is ideal when working with APIs, tracking URLs with UTM parameters, or refactoring routes. You can toggle
        whether parameters are decoded and whether single‑value keys are flattened into strings or kept as arrays.
        Everything runs locally in your browser for fast iteration.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Accurate parsing using the standard <code>URL</code> API</li>
        <li>JSON output with protocol, host, port, path, search, hash, and params</li>
        <li>Options to decode parameters and flatten single values</li>
        <li>Copy full output or just the query string with a click</li>
        <li>Local persistence of your last input and settings</li>
        <li>Accessible controls and keyboard‑friendly inputs</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging query parameters for API endpoints</li>
        <li>Inspecting UTM tags on marketing links</li>
        <li>Comparing route structures during refactors</li>
        <li>Teaching the anatomy of URLs</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> parsing happens entirely in your browser; no data is uploaded. Do not paste secrets you wouldn’t keep on your own device.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a full URL into the input field on the left.</li>
        <li>Toggle “Decode parameters” to see human‑readable values.</li>
        <li>Toggle “Flatten single values” to keep single‑key arrays as strings.</li>
        <li>Click “Copy Output” to copy the structured JSON result.</li>
        <li>Click “Copy Query” to copy only the <code>?query</code> portion if present.</li>
        <li>Use “Sample” to load a demo URL and verify behavior in your browser.</li>
        <li>Clear the input to return to the empty state and start again.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>If a URL is relative, prepend the origin (e.g., <code>https://example.com</code>).</li>
        <li>Invalid URLs show an error; ensure the scheme (http/https) is included.</li>
        <li>Use the query builder to construct parameters from scratch.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Invalid URL</strong> → Include a scheme and a valid host, e.g., <code>https://</code>.</li>
        <li><strong>Params missing</strong> → No <code>?</code> section exists; try “Copy Query” only if present.</li>
        <li><strong>Encoded values</strong> → Turn on “Decode parameters” to convert <code>%20</code> → space.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Parsed components</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`https://example.com:8080/path?a=1&b=2#frag`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "protocol": "https:",
  "host": "example.com:8080",
  "pathname": "/path",
  "params": { "a": "1", "b": ["2"] }
}`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">The tool extracts protocol, host, port, path, parameters, and fragment for quick inspection.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Decoding parameters</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`https://quicktool.dev/?q=hello%20world`}</pre>
        <p>Output (with “Decode parameters” on):</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "params": { "q": "hello world" }
}`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Percent‑encoded values are converted to readable text.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Does this run locally and is it safe?</strong></p><p>Yes. It uses the browser’s built‑in URL parser; nothing is sent over the network.</p></div>
      <div><p><strong>Why do I see “Invalid URL”?</strong></p><p>The input is missing a scheme or host. Try starting with <code>https://</code> and ensure domains are well‑formed.</p></div>
      <div><p><strong>Why are some values still encoded?</strong></p><p>Disable/enable “Decode parameters” depending on your needs; some APIs expect encoded values.</p></div>
      <div><p><strong>How are repeated keys handled?</strong></p><p>When “Flatten single values” is on, single‑value keys become strings and repeated keys become arrays.</p></div>
      <div><p><strong>Can I copy just part of the output?</strong></p><p>Use “Copy Output” for the full JSON or “Copy Query” for just the query string.</p></div>
      <div><p><strong>Will it work with very long URLs?</strong></p><p>Yes, but rendering huge objects can take a moment; the parser itself is fast.</p></div>
      <div><p><strong>Does it support non‑HTTP schemes?</strong></p><p>Any scheme accepted by the <code>URL</code> constructor should parse, but fields vary by protocol.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/query-string-parser">Query String Parser</a> — convert raw <code>a=1&amp;b=2</code> into JSON.</li>
      <li><a className="underline" href="/tools/query-string-builder">Query String Builder</a> — compose parameters safely.</li>
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> — percent‑encode values for links.</li>
      <li><a className="underline" href="/tools/url-decoder">URL Decoder</a> — decode <code>%</code> sequences in text.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
