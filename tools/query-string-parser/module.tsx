import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { QueryStringParser as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'query-string-parser', name: 'Query String Parser', description: 'Convert query strings to JSON', category: 'dev', keywords: ['query','parse','params','decode','url'] } }

function Description() {
  return (
    <div>
      <p>
        The Query String Parser converts raw <code>a=1&amp;b=2</code> strings into structured JSON so you can inspect,
        debug, and reuse parameters across tools. It supports repeated keys and decoding of percent‑encoded values for
        readability.
      </p>
      <p>
        Use this tool when pulling params from logs or when validating link tracking tags. You can choose whether to
        flatten single values into strings or keep arrays for consistent shapes.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Parses query strings with repeated keys</li>
        <li>Options to decode values and flatten single‑value keys</li>
        <li>Copy JSON output with one click</li>
        <li>Local persistence of input and settings</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging UTM and analytics parameters</li>
        <li>Converting <code>?a=1&amp;b=2</code> into a JSON object for scripts</li>
        <li>Teaching how query strings map to key–value pairs</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> parsing runs entirely in your browser. Avoid pasting secrets into pages you don’t control.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a query string such as <code>a=1&amp;b=2&amp;b=3</code> into the input.</li>
        <li>Enable “Decode parameters” if you want <code>%20</code> → spaces.</li>
        <li>Enable “Flatten single values” to convert single‑key arrays into strings.</li>
        <li>Review the JSON output on the right panel.</li>
        <li>Use “Copy Output” to copy the JSON to your clipboard.</li>
        <li>Use “Sample” to load demo parameters.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Remove any leading <code>?</code> or keep it—both work.</li>
        <li>For object‑like shapes, keep arrays for repeated keys.</li>
        <li>Pair with the Query String Builder to round‑trip changes.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Empty output</strong> → The input is blank; paste a non‑empty string.</li>
        <li><strong>Unexpected arrays</strong> → Turn on “Flatten single values”.</li>
        <li><strong>Still encoded</strong> → Turn on “Decode parameters”.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Repeated keys</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`a=1&b=2&b=3`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`{
  "a": "1",
  "b": ["2", "3"]
}`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Repeated keys become arrays to preserve all values.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Decoding values</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`q=hello%20world`}</pre>
        <p>Output (decoded):</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "q": "hello world"
}`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Percent‑encoded characters are converted to readable text.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is parsing local and safe?</strong></p><p>Yes. Everything runs in your browser; nothing is uploaded.</p></div>
      <div><p><strong>Why is the output empty?</strong></p><p>The input is blank or whitespace. Paste a non‑empty query string.</p></div>
      <div><p><strong>Why do I see arrays?</strong></p><p>Repeated keys become arrays. Turn on “Flatten single values” to keep singles as strings.</p></div>
      <div><p><strong>Can I include the leading “?”</strong></p><p>Yes. The tool accepts both forms and strips the prefix internally.</p></div>
      <div><p><strong>Does order of parameters matter?</strong></p><p>JSON output does not guarantee order; value presence is the key.</p></div>
      <div><p><strong>Is there a size limit?</strong></p><p>Browser memory limits apply; typical query strings parse instantly.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/query-string-builder">Query String Builder</a> — construct query strings from pairs.</li>
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> — parse full URLs and query strings together.</li>
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> — percent‑encode values safely.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
