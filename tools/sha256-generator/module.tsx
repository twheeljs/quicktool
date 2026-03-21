import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Sha256Generator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'sha256-generator',
    name: 'SHA-256 Generator',
    description: 'Generate SHA-256 hash from text input',
    category: 'crypto',
    keywords: ['sha256', 'sha-256', 'hash', 'generator', 'secure']
  }
}

function Description() {
  return (
    <div>
      <p>
        The SHA-256 Generator creates SHA-256 hash values from any text input. SHA-256 is part of the SHA-2 family and produces a 256-bit hash, displayed as 64 hexadecimal characters. It&apos;s widely used for security applications, including SSL certificates, Bitcoin, and password verification.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Generate SHA-256 hash from text</li>
        <li>Real-time hash generation</li>
        <li>One-click copy to clipboard</li>
        <li>Uppercase/lowercase output options</li>
        <li>Secure browser-based hashing</li>
        <li>No server processing</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Password hashing and verification</li>
        <li>Data integrity verification</li>
        <li>Digital signatures</li>
        <li>Cryptocurrency applications</li>
        <li>SSL/TLS certificates</li>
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
        <li>The SHA-256 hash is generated automatically.</li>
        <li>Toggle uppercase/lowercase if needed.</li>
        <li>Click "Copy Hash" to copy to clipboard.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>SHA-256 is recommended for security applications.</li>
        <li>Same input always produces identical hash.</li>
        <li>Small changes create completely different hashes.</li>
        <li>For passwords, consider adding salt.</li>
        <li>Use the <a className="underline" href="/tools/sha512-generator">SHA-512 Generator</a> for even stronger security.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Hash mismatch</strong> → Check for encoding differences or hidden characters.</li>
        <li><strong>Empty output</strong> → Ensure input contains text.</li>
        <li><strong>Browser support</strong> → Requires modern browser with Web Crypto API.</li>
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
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Hello World`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e`}</pre>
        <p className="text-sm text-gray-700">SHA-256 hash produces a 64-character hex string.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Empty String</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`(empty string)`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`}</pre>
        <p className="text-sm text-gray-700">SHA-256 of empty string is a known constant.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is SHA-256 secure?</strong></p><p>Yes, SHA-256 is considered secure and is widely used for cryptographic applications. No practical collisions have been found.</p></div>
      <div><p><strong>Can SHA-256 be reversed?</strong></p><p>No, SHA-256 is a one-way function. The hash cannot be mathematically reversed to obtain the original input.</p></div>
      <div><p><strong>What&apos;s the hash length?</strong></p><p>SHA-256 produces a 256-bit (32-byte) hash, displayed as 64 hexadecimal characters.</p></div>
      <div><p><strong>SHA-256 vs SHA-512?</strong></p><p>SHA-512 produces a longer hash (512 bits) and is faster on 64-bit systems. Both are secure; SHA-256 has wider compatibility.</p></div>
      <div><p><strong>Is it good for passwords?</strong></p><p>Yes, but use with a salt for password storage. Consider bcrypt or Argon2 for dedicated password hashing.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha512-generator">SHA-512 Generator</a> — longer hash output.</li>
      <li><a className="underline" href="/tools/md5-generator">MD5 Generator</a> — faster but less secure hash.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
      <li><a className="underline" href="/tools/password-hash">Password Hash Generator</a> — secure password hashing.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Sha256Generator
function Sha256Generator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
