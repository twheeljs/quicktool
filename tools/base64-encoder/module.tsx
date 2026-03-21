import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Base64Encode as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'base64-encoder',
    name: 'Base64 Encoder',
    description: 'Encode plain text into Base64',
    category: 'text',
    keywords: ['base64', 'encode', 'text']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Base64 Encoder converts plain text into Base64 so it can be safely transported in URLs, headers, or compact
        payloads. Use it when you need a quick way to encode snippets without installing command‑line tools.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Fast, in‑browser Base64 encoding with Unicode support</li>
        <li>Two‑panel layout with Copy, Clear, and Sample actions</li>
        <li>Local persistence so your last input is restored</li>
        <li>Keyboard accessible controls and ARIA‑labeled inputs</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Encoding small text payloads for data URIs</li>
        <li>Preparing values for query params or form fields</li>
        <li>Transforming snippets before sending to APIs</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> everything runs locally in your browser. Do not paste secrets into sites you do not control.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste or type your text into the left panel.</li>
        <li>The right panel shows the Base64‑encoded output instantly.</li>
        <li>Click “Copy Output” to copy the encoded string.</li>
        <li>Use “Sample” to load example content and verify behavior.</li>
        <li>Use “Clear” to reset both panels.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Encoding Unicode is supported; emojis and non‑Latin scripts work.</li>
        <li>For decoding, open <a className="underline" href="/tools/base64-decoder">Base64 Decoder</a>.</li>
        <li>For URL‑safe encoding, replace <code>+</code> with <code>-</code> and <code>/</code> with <code>_</code>.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Output is empty</strong> → The input panel is blank; enter text.</li>
        <li><strong>Service rejects characters</strong> → Some systems expect URL‑safe Base64; swap characters as noted above.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Simple text</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`Hello QuickTool`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`SGVsbG8gVG9vbEh1Yg==`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Plain ASCII text becomes Base64.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Unicode</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`你好`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`5L2g5aW9`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Non‑Latin characters encode correctly using UTF‑8.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this safe and local?</strong></p><p>Yes. Encoding runs entirely in your browser; no data is sent anywhere.</p></div>
      <div><p><strong>Why does another service reject my output?</strong></p><p>It may require URL‑safe Base64. Replace <code>+</code>/<code>/</code> with <code>-</code>/<code>_</code>.</p></div>
      <div><p><strong>Can I encode files?</strong></p><p>This tool targets short text. For large files, use a dedicated file tool.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> — decode a Base64 string back to text.</li>
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> — encode data for URLs.</li>
      <li><a className="underline" href="/tools/url-decoder">URL Decoder</a> — decode percent‑encoded strings.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Base64Encode
function Base64Encode() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
