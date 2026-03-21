import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UrlDecode as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'url-decoder',
    name: 'URL Decoder',
    description: 'Decode percent‑encoded strings',
    category: 'text',
    keywords: ['url', 'decode', 'uri']
  }
}

function Description() {
  return (
    <div>
      <p>The URL Decoder converts percent‑encoded strings back into readable text for quick debugging and verification.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Standards‑compliant decoding using <code>decodeURIComponent</code></li>
        <li>Error feedback for malformed sequences</li>
        <li>Two‑panel UI with Copy, Clear, Sample</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> decoding happens locally in your browser.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste the percent‑encoded input on the left.</li>
        <li>If valid, the decoded text appears on the right; otherwise an error is shown.</li>
        <li>Copy the output for use in your app or tests.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`name%3DJohn%20Doe`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`name=John Doe`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Decoding fails?</strong></p><p>Input likely has an invalid escape like <code>%</code> not followed by two hex digits.</p></div>
      <div><p><strong>Plus signs</strong></p><p>Plus signs are literal <code>+</code>. Some protocols map them to spaces; this decoder does not.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> — encode plain text into percent escapes.</li>
      <li><a className="underline" href="/tools/base64-decoder">Base64 Decoder</a> — handle Base64 values embedded in URLs.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = UrlDecode
function UrlDecode() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
