import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Sha1Generator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'sha1-generator',
    name: 'SHA-1 Generator',
    description: 'Generate SHA-1 hash from text input',
    category: 'crypto',
    keywords: ['sha1', 'sha-1', 'hash', 'generator']
  }
}

function Description() {
  return (
    <div>
      <p>
        The SHA-1 Generator creates SHA-1 hash values from any text input. SHA-1 produces a 160-bit hash value, displayed as a 40-character hexadecimal number. While SHA-1 has been deprecated for most security uses, it&apos;s still used for legacy compatibility and non-cryptographic purposes.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Generate SHA-1 hash from text</li>
        <li>Real-time hash generation</li>
        <li>One-click copy to clipboard</li>
        <li>Case formatting options</li>
        <li>Uses Web Crypto API</li>
        <li>Works completely offline</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Git commit identification</li>
        <li>File integrity verification</li>
        <li>Legacy system compatibility</li>
        <li>API signature generation (legacy)</li>
        <li>Data deduplication</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All hashing happens locally in your browser. Note: SHA-1 is considered cryptographically weak and should not be used for security-critical applications.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your text in the input field.</li>
        <li>The SHA-1 hash is computed automatically.</li>
        <li>Use the case toggle to change output format.</li>
        <li>Click "Copy Hash" to copy to clipboard.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>SHA-1 is faster than SHA-256 but less secure.</li>
        <li>Git uses SHA-1 for commit identifiers.</li>
        <li>For security, prefer SHA-256 or SHA-512.</li>
        <li>Same input always produces identical hash.</li>
        <li>Use the <a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> for secure applications.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Hash mismatch</strong> → Check for encoding differences or hidden characters.</li>
        <li><strong>Empty output</strong> → Ensure the input field contains text.</li>
        <li><strong>Browser compatibility</strong> → SHA-1 requires Web Crypto API support.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Text Hash</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Hello World`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`0a4d55a8d778e5022fab701977c5d840bbc486d0`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">SHA-1 produces a 40-character hex string.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Empty String</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`(empty string)`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`da39a3ee5e6b4b0d3255bfef95601890afd80709`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Even empty input produces a consistent hash.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is SHA-1 still secure?</strong></p><p>No, SHA-1 has known collision vulnerabilities. Use SHA-256 or SHA-3 for security purposes.</p></div>
      <div><p><strong>Why does Git still use SHA-1?</strong></p><p>Git&apos;s design relies on SHA-1 for object identification. Migration to SHA-256 is planned but complex.</p></div>
      <div><p><strong>What&apos;s the hash length?</strong></p><p>SHA-1 produces a 160-bit (20-byte) hash, displayed as 40 hexadecimal characters.</p></div>
      <div><p><strong>Can SHA-1 be reversed?</strong></p><p>No cryptographic hash can be reversed. However, rainbow tables can crack common inputs.</p></div>
      <div><p><strong>When should I use SHA-1 vs SHA-256?</strong></p><p>Use SHA-1 only for legacy compatibility. Use SHA-256 for all new applications requiring security.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — more secure alternative.</li>
      <li><a className="underline" href="/tools/sha512-generator">SHA-512 Generator</a> — longer hash for higher security.</li>
      <li><a className="underline" href="/tools/md5-generator">MD5 Generator</a> — faster but less secure hash.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Sha1Generator
function Sha1Generator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
