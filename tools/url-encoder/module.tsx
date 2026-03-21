import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UrlEncode as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'url-encoder',
    name: 'URL Encoder',
    description: 'Percent‑encode text for URLs',
    category: 'text',
    keywords: ['url', 'encode', 'uri']
  }
}

function Description() {
  return (
    <div>
      <p>The URL Encoder converts arbitrary text into percent‑encoded form so it can safely travel in query strings and paths.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Accurate UTF‑8 percent‑encoding using <code>encodeURIComponent</code></li>
        <li>Two‑panel UI with Copy, Clear, and Sample</li>
        <li>Local persistence for inputs</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Encoding user‑entered values for query strings</li>
        <li>Testing backend URL decoding behavior</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> runs locally in your browser; nothing is uploaded.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste the text you need to encode into the left panel.</li>
        <li>Review the percent‑encoded output on the right.</li>
        <li>Copy the output and use it in your URLs.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use <a className="underline" href="/tools/url-decoder">URL Decoder</a> to reverse the process.</li>
        <li>Spaces become <code>%20</code>; plus signs are literal <code>+</code> only if produced elsewhere.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: Text with spaces</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`name=John Doe & city=New York`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`name%3DJohn%20Doe%20%26%20city%3DNew%20York`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Local only?</strong></p><p>Yes, encoding uses native browser APIs on your device.</p></div>
      <div><p><strong>Plus signs vs spaces?</strong></p><p>This tool outputs <code>%20</code> for spaces. Some legacy systems treat <code>+</code> as a space; confirm expectations.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/url-decoder">URL Decoder</a> — decode encoded strings back to text.</li>
      <li><a className="underline" href="/tools/base64-encoder">Base64 Encoder</a> — encode payloads for non‑URL contexts.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = UrlEncode
function UrlEncode() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
