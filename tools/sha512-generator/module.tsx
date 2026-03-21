import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Sha512Generator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'sha512-generator',
    name: 'SHA-512 Generator',
    description: 'Generate SHA-512 hash from text input',
    category: 'crypto',
    keywords: ['sha512', 'sha-512', 'hash', 'generator', 'secure']
  }
}

function Description() {
  return (
    <div>
      <p>
        The SHA-512 Generator creates SHA-512 hash values from any text input. SHA-512 is part of the SHA-2 family and produces a 512-bit hash, displayed as 128 hexadecimal characters. It provides the highest level of security among SHA-2 algorithms and is ideal for applications requiring maximum hash strength.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Generate SHA-512 hash from text</li>
        <li>Real-time hash generation</li>
        <li>One-click copy to clipboard</li>
        <li>Uppercase/lowercase output options</li>
        <li>Maximum security hash length</li>
        <li>No server processing</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>High-security password hashing</li>
        <li>Cryptographic applications</li>
        <li>Digital signatures</li>
        <li>Blockchain and cryptocurrency</li>
        <li>Certificate authorities</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All hashing happens locally in your browser using the Web Crypto API. Your data is never transmitted.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter or paste your text in the input field.</li>
        <li>The SHA-512 hash is generated automatically.</li>
        <li>Toggle uppercase/lowercase if needed.</li>
        <li>Click "Copy Hash" to copy to clipboard.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>SHA-512 is faster on 64-bit systems due to its design.</li>
        <li>Use SHA-512 when maximum hash length is required.</li>
        <li>Same input always produces identical hash.</li>
        <li>Consider SHA-256 for broader compatibility.</li>
        <li>For passwords, use with salt or consider bcrypt.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Hash too long</strong> → SHA-512 produces 128 hex characters. Consider SHA-256 for shorter output.</li>
        <li><strong>Hash mismatch</strong> → Check for encoding differences or hidden characters.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Simple Text</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Hello World`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`2c74fd17edafd80e8447b0d46741ee243b7eb74dd2149a0ab1b9246fb30382f27e853d8585719e0e67cbda0daa8145884eacf4c35bff1f6c9d9977e1e6d4a9d4`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">SHA-512 produces a 128-character hex string.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Empty String</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`(empty string)`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">SHA-512 of empty string is a known constant.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>When should I use SHA-512 vs SHA-256?</strong></p><p>Use SHA-512 when you need maximum security or on 64-bit systems where it performs better. SHA-256 is sufficient for most applications.</p></div>
      <div><p><strong>Is SHA-512 more secure than SHA-256?</strong></p><p>Both are considered secure. SHA-512&apos;s longer output makes brute-force attacks harder, but SHA-256 is adequate for most uses.</p></div>
      <div><p><strong>What&apos;s the hash length?</strong></p><p>SHA-512 produces a 512-bit (64-byte) hash, displayed as 128 hexadecimal characters.</p></div>
      <div><p><strong>Is SHA-512 good for passwords?</strong></p><p>Yes, but bcrypt or Argon2 are better choices as they&apos;re designed specifically for password hashing with built-in salting.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — standard secure hash.</li>
      <li><a className="underline" href="/tools/md5-generator">MD5 Generator</a> — faster but less secure.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
      <li><a className="underline" href="/tools/password-hash">Password Hash Generator</a> — secure password hashing.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Sha512Generator
function Sha512Generator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
