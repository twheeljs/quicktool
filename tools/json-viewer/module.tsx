import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonViewer as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Pretty‑print, validate, and explore JSON data with tree, table, and code views',
    category: 'json',
    keywords: ['json', 'formatter', 'pretty print', 'viewer', 'validator', 'parser', 'tree view', 'table view']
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
        Choose between three view modes: <strong>Code</strong> for formatted text output, <strong>Tree</strong> for
        an interactive collapsible tree structure, or <strong>Table</strong> for a tabular view of JSON arrays.
        Upload JSON files directly, download formatted output, or paste from your clipboard — all processing happens
        locally in your browser for maximum privacy.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Three view modes: Code (formatted text), Tree (collapsible), and Table (for arrays)</li>
        <li>Configurable indentation: 2 spaces, 4 spaces, or tabs</li>
        <li>Optional alphabetical key sorting for easier scanning and comparison</li>
        <li>Instant validation with detailed error messages and error context</li>
        <li>File upload: load JSON files directly from your device</li>
        <li>Download: save formatted JSON as a file</li>
        <li>Two‑panel layout for side‑by‑side input and output</li>
        <li>Mobile‑friendly tab switcher for smaller screens</li>
        <li>Local persistence that restores your last input and settings</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging API responses from REST or GraphQL endpoints</li>
        <li>Exploring nested data structures with the interactive tree view</li>
        <li>Viewing JSON arrays as tables for easier data analysis</li>
        <li>Cleaning up configuration files such as <code>package.json</code> or app settings</li>
        <li>Preparing JSON payloads for API testing or documentation</li>
        <li>Validating JSON files before committing to version control</li>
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
        <li>Open the tool. You can paste JSON, drag a file, or click &ldquo;Upload File&rdquo; to load JSON from your device.</li>
        <li>If there is a syntax error, an error panel appears with details about what went wrong and where.</li>
        <li>Once valid, the right panel shows your JSON in the selected view mode (Code, Tree, or Table).</li>
        <li>Use the view mode tabs (Code / Tree / Table) to switch between different visualizations.</li>
        <li>In Tree view, click on objects and arrays to expand or collapse them.</li>
        <li>Table view automatically displays JSON arrays of objects as a spreadsheet‑like table.</li>
        <li>Adjust indentation or enable key sorting using the settings above the panels.</li>
        <li>Use &ldquo;Copy&rdquo; to copy formatted JSON, or &ldquo;Download&rdquo; to save it as a file.</li>
        <li>Use &ldquo;Minify&rdquo; to collapse JSON to a single line for compact transmission.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use <strong>Tree view</strong> to navigate deeply nested JSON structures — click to expand/collapse.</li>
        <li>Use <strong>Table view</strong> when your JSON is an array of similar objects for easy comparison.</li>
        <li>Enable &ldquo;Sort keys&rdquo; when comparing two JSON objects to make differences easier to spot.</li>
        <li>Upload large JSON files instead of pasting to avoid clipboard size limits.</li>
        <li>Working with Base64? Decode it first with <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> and then paste the result here.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>&ldquo;Invalid JSON&rdquo;</strong> → Ensure strings use double quotes and remove trailing commas. Check the error context shown in the error panel.</li>
        <li><strong>Table view shows error</strong> → Table view only works with arrays of objects, not nested arrays or primitives.</li>
        <li><strong>Large input feels slow</strong> → The tool debounces parsing for large inputs. Upload a file instead of pasting very large JSON.</li>
        <li><strong>Keys are in wrong order</strong> → By default, key order is preserved. Enable &ldquo;Sort keys&rdquo; if you want alphabetical ordering.</li>
        <li><strong>Tree view not expanding</strong> → Click on the row containing the object or array. The arrow icon indicates expandable items.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Example 1: Tree View</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{"users":[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]}`}</pre>
      <p>Tree view output (click to expand/collapse):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`▶ "users": [2]
  ▶ "0": {2}
    "id": 1
    "name": "Alice"
  ▶ "1": {2}
    "id": 2
    "name": "Bob"`}</pre>
      <p className="text-sm text-gray-700 dark:text-gray-300">Tree view lets you navigate nested structures visually, expanding only what you need.</p>

      <h3 className="text-base font-semibold">Example 2: Table View</h3>
      <p>Input (array of objects):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`[
  {"name": "Alice", "role": "admin", "active": true},
  {"name": "Bob", "role": "user", "active": false}
]`}</pre>
      <p>Table view renders this as:</p>
      <div className="bg-gray-50 p-3 rounded border overflow-auto text-sm">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="border px-2 py-1 text-left">#</th>
              <th className="border px-2 py-1 text-left">name</th>
              <th className="border px-2 py-1 text-left">role</th>
              <th className="border px-2 py-1 text-left">active</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border px-2 py-1">1</td><td className="border px-2 py-1">"Alice"</td><td className="border px-2 py-1">"admin"</td><td className="border px-2 py-1">true</td></tr>
            <tr><td className="border px-2 py-1">2</td><td className="border px-2 py-1">"Bob"</td><td className="border px-2 py-1">"user"</td><td className="border px-2 py-1">false</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300">Table view is perfect for comparing objects in an array at a glance.</p>

      <h3 className="text-base font-semibold">Example 3: Error Detection</h3>
      <p>Input (invalid — trailing comma):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`{
  "status": "ok",
  "count": 42,
}`}</pre>
      <p>The error panel shows the exact location and suggests common fixes.</p>
      <p className="text-sm text-gray-700 dark:text-gray-300">JSON does not allow trailing commas — remove the comma after <code>42</code> to fix.</p>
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
        <p><strong>What is the difference between Code, Tree, and Table views?</strong></p>
        <p><strong>Code</strong> shows formatted JSON text. <strong>Tree</strong> displays a collapsible tree for navigating nested structures. <strong>Table</strong> renders arrays of objects as a spreadsheet‑like table for easy comparison.</p>
      </div>
      <div>
        <p><strong>Why does Table view say it only works for arrays?</strong></p>
        <p>Table view needs a consistent column structure. It works best with JSON arrays where each element is an object with similar keys. Single objects or nested arrays cannot be displayed as a flat table.</p>
      </div>
      <div>
        <p><strong>Can I upload JSON files?</strong></p>
        <p>Yes. Click &ldquo;Upload File&rdquo; to load a JSON file from your device. This is useful for large files that may not fit on your clipboard.</p>
      </div>
      <div>
        <p><strong>How do I download the formatted JSON?</strong></p>
        <p>Click the &ldquo;Download&rdquo; button to save the formatted JSON as a <code>.json</code> file. The file will use your current indentation settings.</p>
      </div>
      <div>
        <p><strong>Can it handle large JSON files?</strong></p>
        <p>Yes, the tool is optimized for speed and handles large files well. Parsing is debounced to keep the UI responsive. Very large files (tens of MB) may take a few seconds to render in Tree or Table view.</p>
      </div>
      <div>
        <p><strong>Does the tool sort object keys?</strong></p>
        <p>By default, keys remain in their original order. Enable &ldquo;Sort keys&rdquo; to alphabetically sort keys at all levels of nested objects.</p>
      </div>
      <div>
        <p><strong>Can I minify JSON?</strong></p>
        <p>Yes. Click &ldquo;Minify&rdquo; to collapse your JSON to a single line by removing all whitespace. This is useful for preparing compact payloads.</p>
      </div>
      <div>
        <p><strong>Why am I seeing &ldquo;Unexpected token&rdquo; errors?</strong></p>
        <p>This usually means there&apos;s a syntax error. Common causes include missing quotes around keys, single quotes instead of double quotes, trailing commas, or mismatched brackets. Check the error context in the error panel.</p>
      </div>
      <div>
        <p><strong>Does the tool preserve my input?</strong></p>
        <p>Yes. Your input and settings are automatically saved in your browser&apos;s localStorage. They will be restored the next time you visit. Clear your browser data to reset.</p>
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
