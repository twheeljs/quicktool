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
        issues immediately. If the input is not valid JSON, you will see an actionable error instead of a crash.
      </p>
      <p>
        Use this when you need to quickly understand nested objects and arrays, compare structures, or prepare
        payloads for APIs and configuration files. The viewer preserves key order, supports large inputs, and is
        optimized for fast, in‑browser formatting.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Fast pretty‑printing with consistent two‑space indentation</li>
        <li>Instant validation with clear error messages for malformed JSON</li>
        <li>Two‑panel layout for side‑by‑side input and formatted output</li>
        <li>Copy, Clear, and Sample actions for quick workflows</li>
        <li>Local persistence that restores your last input (no servers)</li>
        <li>Keyboard and screen‑reader friendly controls</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Debugging API responses from REST or GraphQL endpoints</li>
        <li>Cleaning up configuration files such as <code>package.json</code> or app settings</li>
        <li>Exploring nested data structures from logs and exports</li>
        <li>Teaching or learning the JSON data model</li>
      </ul>

      <p className="mt-4">
        <strong>Privacy &amp; security:</strong> everything runs locally in your browser. Your JSON never leaves your
        device, which makes the tool safe for sensitive snippets. For text transformations you can also try
        <a className="underline ml-1" href="/tools/base64-decoder">Base64 Decoder</a> if your JSON is Base64‑encoded.
      </p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Open the tool and focus the left “Input” panel.</li>
        <li>Paste your JSON text (minified or formatted is fine).</li>
        <li>
          If there is a syntax error, an error banner appears on the right. Fix the highlighted issue (missing comma,
          mismatched bracket, invalid quotes).
        </li>
        <li>Once valid, the right panel shows pretty‑printed JSON with two‑space indentation.</li>
        <li>Use “Copy Output” to copy the formatted JSON to your clipboard.</li>
        <li>Use “Clear” to reset, or “Sample” to load an example payload.</li>
        <li>Optionally tweak the input and repeat until it looks correct.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>When in doubt, ensure all object keys are wrapped in double quotes.</li>
        <li>Look for trailing commas; JSON does not allow them.</li>
        <li>Use the “Sample” button to confirm that the tool works in your browser.</li>
        <li>Working with Base64? Decode it first with <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> and then paste the result here.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>“Invalid JSON”</strong> → Ensure strings use double quotes and remove trailing commas.</li>
        <li><strong>Output is empty</strong> → The input may be blank or only whitespace; paste valid JSON.</li>
        <li><strong>Large input feels slow</strong> → Paste first, wait a moment; formatting runs efficiently but very large data can take a second.</li>
        <li><strong>Copied output looks minified</strong> → Make sure you copied from the right panel after it shows formatted text.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Example 1: Minified → Formatted</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{"name":"QuickTool","tools":[{"name":"JSON Viewer"}]}`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "name": "QuickTool",
  "tools": [
    {
      "name": "JSON Viewer"
    }
  ]
}`}</pre>
      <p className="text-sm text-gray-700">The structure is expanded with indentation, making arrays and objects easy to scan.</p>

      <h3 className="text-base font-semibold">Example 2: Fix an error</h3>
      <p>Input (invalid – trailing comma):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "ok": true,
}`}</pre>
      <p>Output: An error banner appears. Remove the trailing comma after <code>true</code>, then the output renders as:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{
  "ok": true
}`}</pre>
      <p className="text-sm text-gray-700">The viewer enforces strict JSON syntax to avoid surprises when sending data to APIs.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>Does this run locally and is it safe?</strong></p>
        <p>Yes. All parsing and formatting happen in your browser. No data is uploaded to any server, so it’s safe for everyday snippets.</p>
      </div>
      <div>
        <p><strong>Why is my output empty?</strong></p>
        <p>The input is either empty or invalid. Paste valid JSON and ensure you fix any syntax errors highlighted by the tool.</p>
      </div>
      <div>
        <p><strong>Can it handle large JSON files?</strong></p>
        <p>The viewer is optimized for speed and handles typical API payloads well. Very large multi‑MB files may take a moment to render.</p>
      </div>
      <div>
        <p><strong>What characters are allowed?</strong></p>
        <p>Only valid JSON syntax is allowed: double‑quoted strings, numbers, booleans, null, arrays, and objects. Comments and trailing commas are not permitted.</p>
      </div>
      <div>
        <p><strong>Does it sort keys?</strong></p>
        <p>No. Keys remain in their original order to avoid changing the meaning of the structure.</p>
      </div>
      <div>
        <p><strong>How do I convert from Base64‑encoded JSON?</strong></p>
        <p>First decode with <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a>, then paste the result into the viewer to format it.</p>
      </div>
      <div>
        <p><strong>Will it highlight differences between two objects?</strong></p>
        <p>This tool focuses on formatting and validation. For diffs, paste outputs into your preferred diff viewer.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li>
        <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> — decode Base64‑encoded JSON before formatting.
      </li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = JsonViewer
export { Description, HowTo, Example, FAQ, Related }
function JsonViewer() {
  return <ToolClient />
}
