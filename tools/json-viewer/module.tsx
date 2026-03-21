import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonViewer as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Pretty‑print, validate, and explore JSON data in your browser',
    category: 'json',
    keywords: ['json', 'formatter', 'pretty print', 'viewer', 'validator', 'parser']
  }
}

function Description() {
  return (
    <div>
      <p>
        The JSON Viewer formats and validates JSON so it is easier to read and debug. Paste raw or minified JSON
        into the input, and the tool will parse it and produce a clean, indented output that highlights structural
        issues immediately. If the input is not valid JSON, you will see an actionable error message with context
        about what went wrong, instead of a generic crash.
      </p>
      <p>
        Use this when you need to quickly understand nested objects and arrays, compare structures, or prepare
        payloads for APIs and configuration files. The viewer preserves key order by default, supports large inputs
        with debounced parsing, and is optimized for fast, in‑browser formatting without any server calls.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Configurable indentation: 2 spaces, 4 spaces, or tabs</li>
        <li>Optional alphabetical key sorting for easier scanning</li>
        <li>Instant validation with detailed error messages and context</li>
        <li>Two‑panel layout for side‑by‑side input and formatted output</li>
        <li>Mobile‑friendly tab switcher for smaller screens</li>
        <li>Copy, Minify, Clear, and Sample actions for quick workflows</li>
        <li>Local persistence that restores your last input and settings</li>
        <li>Keyboard and screen‑reader friendly controls</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging API responses from REST or GraphQL endpoints</li>
        <li>Cleaning up configuration files such as <code>package.json</code> or app settings</li>
        <li>Exploring nested data structures from logs and exports</li>
        <li>Preparing JSON payloads for API testing or documentation</li>
        <li>Teaching or learning the JSON data model</li>
        <li>Validating JSON before committing to version control</li>
      </ul>

      <p className="mt-4">
        <strong>Privacy &amp; security:</strong> everything runs locally in your browser. Your JSON never leaves your
        device, which makes the tool safe for sensitive snippets like credentials or private configuration.
        No data is sent to any server, and your input is only stored in your browser&apos;s localStorage.
      </p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Open the tool and focus the left &ldquo;Input&rdquo; panel (or the Input tab on mobile).</li>
        <li>Paste your JSON text. Minified, already formatted, or raw output from an API all work.</li>
        <li>
          If there is a syntax error, an error panel appears on the right with details about what went wrong
          and where. Fix the highlighted issue (missing comma, mismatched bracket, invalid quotes, trailing comma).
        </li>
        <li>Once valid, the right panel shows pretty‑printed JSON with your chosen indentation.</li>
        <li>Adjust indentation or enable key sorting using the settings above the panels.</li>
        <li>Use &ldquo;Copy Output&rdquo; to copy the formatted JSON to your clipboard.</li>
        <li>Use &ldquo;Minify&rdquo; to collapse your JSON back to a single line for compact storage or transmission.</li>
        <li>Use &ldquo;Clear&rdquo; to reset, or &ldquo;Sample&rdquo; to load an example payload.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Enable &ldquo;Sort keys&rdquo; when comparing two JSON objects to make differences easier to spot.</li>
        <li>When in doubt, ensure all object keys are wrapped in double quotes — single quotes are not valid JSON.</li>
        <li>Look for trailing commas; JSON does not allow them (unlike JavaScript objects).</li>
        <li>Use the &ldquo;Sample&rdquo; button to confirm that the tool works in your browser.</li>
        <li>Working with Base64? Decode it first with <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> and then paste the result here.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>&ldquo;Invalid JSON&rdquo;</strong> → Ensure strings use double quotes and remove trailing commas. Check the error context shown in the error panel.</li>
        <li><strong>Output is empty</strong> → The input may be blank or only whitespace; paste valid JSON.</li>
        <li><strong>Large input feels slow</strong> → The tool debounces parsing for large inputs. Paste first, wait a moment; very large files (several MB) may take a second.</li>
        <li><strong>Copied output looks minified</strong> → Make sure you copied from the right panel after it shows formatted text, not directly from the input.</li>
        <li><strong>Keys are in wrong order</strong> → By default, key order is preserved. Enable &ldquo;Sort keys&rdquo; if you want alphabetical ordering.</li>
        <li><strong>Error position seems wrong</strong> → JSON parsers report the position where they gave up, which may be after the actual error. Check nearby quotes and brackets.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Example 1: Minified → Formatted</h3>
      <p>Input (minified JSON):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{"name":"QuickTool","tools":[{"name":"JSON Viewer","features":["pretty-print","validate"]}]}`}</pre>
      <p>Output (formatted with 2‑space indent):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{
  "name": "QuickTool",
  "tools": [
    {
      "name": "JSON Viewer",
      "features": [
        "pretty-print",
        "validate"
      ]
    }
  ]
}`}</pre>
      <p className="text-sm text-gray-700">The structure is expanded with indentation, making nested arrays and objects easy to scan and edit.</p>

      <h3 className="text-base font-semibold">Example 2: Detecting and fixing an error</h3>
      <p>Input (invalid — trailing comma):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{
  "status": "ok",
  "count": 42,
}`}</pre>
      <p>Output: An error panel appears showing the problem. JSON does not allow trailing commas after the last property.</p>
      <p>Fixed input:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{
  "status": "ok",
  "count": 42
}`}</pre>
      <p className="text-sm text-gray-700">The viewer enforces strict JSON syntax to avoid surprises when sending data to APIs.</p>

      <h3 className="text-base font-semibold">Example 3: Sorting keys</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{"zebra":1,"apple":2,"mango":3}`}</pre>
      <p>Output with &ldquo;Sort keys&rdquo; enabled:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{
  "apple": 2,
  "mango": 3,
  "zebra": 1
}`}</pre>
      <p className="text-sm text-gray-700">Sorting keys alphabetically makes it easier to find properties and compare objects.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>Does this tool run locally and is it safe for sensitive data?</strong></p>
        <p>Yes. All parsing and formatting happen entirely in your browser. No data is uploaded to any server, so it&apos;s safe for everyday snippets as well as sensitive configuration or credentials.</p>
      </div>
      <div>
        <p><strong>Why is my output empty?</strong></p>
        <p>The input is either empty or invalid. Paste valid JSON and ensure you fix any syntax errors highlighted by the tool. An empty state message will guide you when there&apos;s no input.</p>
      </div>
      <div>
        <p><strong>Can it handle large JSON files?</strong></p>
        <p>The viewer is optimized for speed and handles typical API payloads well. Very large multi‑MB files may take a moment to render due to browser limitations, but parsing is debounced to keep the UI responsive.</p>
      </div>
      <div>
        <p><strong>What characters are allowed in JSON?</strong></p>
        <p>Only valid JSON syntax is allowed: double‑quoted strings, numbers, booleans (true/false), null, arrays (with square brackets), and objects (with curly braces). Comments and trailing commas are not permitted in standard JSON.</p>
      </div>
      <div>
        <p><strong>Does the tool sort object keys?</strong></p>
        <p>By default, keys remain in their original order to preserve the structure. You can enable the &ldquo;Sort keys&rdquo; option to alphabetically sort keys at all levels of nested objects.</p>
      </div>
      <div>
        <p><strong>How do I convert from Base64‑encoded JSON?</strong></p>
        <p>First decode with <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a>, then paste the result into the viewer to format it.</p>
      </div>
      <div>
        <p><strong>Will it highlight differences between two JSON objects?</strong></p>
        <p>This tool focuses on formatting and validation. For comparing two JSON documents, use the <a className="underline" href="/tools/json-diff">JSON Diff</a> tool which shows added, removed, and changed properties.</p>
      </div>
      <div>
        <p><strong>Can I minify JSON back after formatting?</strong></p>
        <p>Yes. Use the &ldquo;Minify&rdquo; button to collapse your formatted JSON back to a single line, removing all whitespace. This is useful for preparing compact payloads.</p>
      </div>
      <div>
        <p><strong>Why am I seeing &ldquo;Unexpected token&rdquo; errors?</strong></p>
        <p>This usually means there&apos;s a syntax error at the position reported. Common causes include missing quotes around keys, single quotes instead of double quotes, trailing commas, or mismatched brackets. Check the error context shown in the error panel.</p>
      </div>
      <div>
        <p><strong>Does the tool preserve my input?</strong></p>
        <p>Yes. Your input and settings are automatically saved in your browser&apos;s localStorage. They will be restored the next time you visit the page. Clear your browser data to reset.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li>
        <a className="underline" href="/tools/json-diff">JSON Diff</a> — compare two JSON documents and see differences.
      </li>
      <li>
        <a className="underline" href="/tools/json-validator">JSON Validator</a> — validate JSON syntax with detailed error reports.
      </li>
      <li>
        <a className="underline" href="/tools/json-minifier">JSON Minifier</a> — compress JSON by removing whitespace.
      </li>
      <li>
        <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> — decode Base64‑encoded JSON before formatting.
      </li>
      <li>
        <a className="underline" href="/tools/json-formatter">JSON Formatter</a> — alternative formatter with additional options.
      </li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = JsonViewer
export { Description, HowTo, Example, FAQ, Related }

function JsonViewer() {
  return <ToolClient />
}
