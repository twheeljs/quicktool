import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HmacGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'hmac-generator',
    name: 'HMAC Generator',
    description: 'Generate HMAC signatures with various hash algorithms',
    category: 'crypto',
    keywords: ['hmac', 'signature', 'hash', 'mac']
  }
}

function Description() {
  return (
    <div>
      <p>
        The HMAC Generator creates Hash-based Message Authentication Codes (HMAC) using a secret key. HMAC provides both data integrity and authentication, commonly used in API signatures and secure communications.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Support for SHA-256, SHA-384, SHA-512</li>
        <li>Key-based message authentication</li>
        <li>API signature generation</li>
        <li>Real-time hash output</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>API request signing</li>
        <li>Webhook verification</li>
        <li>Message authentication</li>
        <li>Data integrity verification</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All HMAC generation happens locally in your browser.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your message data.</li>
        <li>Enter your secret key.</li>
        <li>Select the hash algorithm.</li>
        <li>Copy the generated HMAC signature.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: API Signature</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Message: {"user": "john", "action": "update"}
Key: my-secret-key
Algorithm: SHA-256`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`a1b2c3d4e5f6...`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is HMAC?</strong></p><p>HMAC is a mechanism for message authentication using cryptographic hash functions and a secret key.</p></div>
      <div><p><strong>Which algorithm should I use?</strong></p><p>SHA-256 is most common. Use SHA-512 for higher security requirements.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — basic SHA-256 hashing.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = HmacGenerator
function HmacGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
