import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Base64Decode as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'base64-decoder',
    name: 'Base64 Decoder',
    description: 'Decode Base64 strings into human‑readable text safely in your browser',
    category: 'text',
    keywords: ['base64', 'decode', 'decoder', 'text', 'binary to text']
  }
}

function Description() {
  return (
    <div>
      <p>
        Base64 Decode converts Base64‑encoded strings back into plain text. Paste any Base64 payload and the tool will
        decode it instantly, showing a clear result or an error if the input is not valid.
      </p>
      <p>
        This is useful when inspecting data from HTTP headers, data URIs, tokens, or exports that are commonly encoded
        for safe transport. The decoder handles typical padding and whitespace gracefully.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Fast, in‑browser Base64 decoding</li>
        <li>Two‑panel layout with toolbar actions (Copy, Clear, Sample)</li>
        <li>Helpful error messages for invalid characters or padding</li>
        <li>Local persistence that restores your last input</li>
        <li>Keyboard accessible UI and ARIA‑labeled controls</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Decoding text embedded in data URIs</li>
        <li>Reading Base64 fields from API responses or logs</li>
        <li>Checking small payloads before converting them to JSON with <a className="underline" href="/tools/json-viewer">JSON Viewer</a></li>
      </ul>

      <p className="mt-4">
        <strong>Privacy &amp; security:</strong> decoding happens entirely in your browser; nothing is uploaded. Do not
        paste secrets or large binary blobs you do not trust.
      </p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Focus the left input and paste your Base64 string.</li>
        <li>If the input is valid, the right panel shows the decoded text instantly.</li>
        <li>If you see an error, check for invalid characters or missing padding (<code>=</code>).</li>
        <li>Click “Copy Output” to copy the decoded result.</li>
        <li>Use “Sample” to load a quick example and verify your environment.</li>
        <li>Use “Clear” to reset and paste another string.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Remove spaces and newlines—pure Base64 is continuous.</li>
        <li>If padding is missing, try adding one or two <code>=</code> at the end.</li>
        <li>To pretty‑print JSON after decoding, open it in <a className="underline" href="/tools/json-viewer">JSON Viewer</a>.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>“Invalid Base64”</strong> → Input contains characters outside A‑Z, a‑z, 0‑9, +, /, or bad padding.</li>
        <li><strong>Output is garbled</strong> → The original content might be binary; this tool decodes to text only.</li>
        <li><strong>Empty output</strong> → Input is empty or whitespace only; paste a valid string.</li>
        <li><strong>Slow with long strings</strong> → Decoding is fast, but very large blobs can take a moment to render.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Example 1: Simple text</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`SGVsbG8gV29ybGQh`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`Hello World!`}</pre>
      <p className="text-sm text-gray-700 dark:text-gray-300">A straightforward Base64 string is decoded to readable text.</p>

      <h3 className="text-base font-semibold">Example 2: Decoding JSON then viewing</h3>
      <p>Input (Base64‑encoded JSON):</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`eyJuYW1lIjoiVG9vbEh1YiIsInRvb2xzIjpbeyJuYW1lIjoiSlNPTiBWaWV3ZXIifV19`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`{"name":"QuickTool","tools":[{"name":"JSON Viewer"}]}`}</pre>
      <p className="text-sm text-gray-700">
        The decoded text is JSON. For formatting and validation, open it in <a className="underline" href="/tools/json-viewer">JSON Viewer</a>.
      </p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>Is decoding done locally?</strong></p>
        <p>Yes. All decoding happens in your browser; nothing is sent to any server.</p>
      </div>
      <div>
        <p><strong>Why is my output empty or incorrect?</strong></p>
        <p>The input may have invalid characters or missing padding. Remove whitespace and add <code>=</code> as needed.</p>
      </div>
      <div>
        <p><strong>Can I decode images or files?</strong></p>
        <p>This tool targets text output. Binary content may appear garbled; use a dedicated binary decoder for files.</p>
      </div>
      <div>
        <p><strong>How big can the input be?</strong></p>
        <p>Typical short payloads are instant. Extremely large strings may render slowly depending on your device.</p>
      </div>
      <div>
        <p><strong>My string has URL‑safe characters (‑ and _). Is that okay?</strong></p>
        <p>Replace <code>-</code> with <code>+</code> and <code>_</code> with <code>/</code> before decoding, or adjust at the source if possible.</p>
      </div>
      <div>
        <p><strong>What about security?</strong></p>
        <p>Decoding is local, but never paste secrets into sites you don’t trust. This tool does not transmit your input.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li>
        <a className="underline" href="/tools/json-viewer">JSON Viewer</a> — format and validate JSON after decoding it.
      </li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Base64Decode
export { Description, HowTo, Example, FAQ, Related }
function Base64Decode() {
  return <ToolClient />
}
