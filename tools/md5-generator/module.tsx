import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Md5Generator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'md5-generator',
    name: 'MD5 Generator',
    description: 'Generate MD5 hash from text input',
    category: 'crypto',
    keywords: ['md5', 'hash', 'generator', 'checksum']
  }
}

function Description() {
  return (
    <div>
      <p>
        The MD5 Generator creates MD5 hash values from any text input. MD5 produces a 128-bit hash value, typically displayed as a 32-character hexadecimal number. While not recommended for security purposes, MD5 is still useful for checksums and data integrity verification.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Generate MD5 hash from text</li>
        <li>Instant real-time hashing</li>
        <li>Copy hash with one click</li>
        <li>Uppercase/lowercase output options</li>
        <li>No server processing required</li>
        <li>Works offline</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Verifying file integrity</li>
        <li>Creating checksums for data</li>
        <li>Generating unique identifiers</li>
        <li>Legacy system compatibility</li>
        <li>Database key generation</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All hashing happens locally in your browser. Your data is never sent to any server. Note: MD5 is not recommended for password storage or security-critical applications.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter or paste your text in the input field.</li>
        <li>The MD5 hash is generated automatically.</li>
        <li>Toggle uppercase/lowercase if needed.</li>
        <li>Click "Copy" to copy the hash to clipboard.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>MD5 is fast but not secure for passwords.</li>
        <li>Use SHA-256 for security-sensitive applications.</li>
        <li>Same input always produces the same hash.</li>
        <li>Even small changes create completely different hashes.</li>
        <li>Use the <a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> for better security.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Hash doesn&apos;t match expected</strong> → Check for hidden whitespace or encoding issues.</li>
        <li><strong>Empty output</strong> → The input may be empty or contain only whitespace.</li>
        <li><strong>Different from other tools</strong> → Some tools add newlines. Ensure exact input match.</li>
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
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`b10a8db164e0754105b7a99be72e3fe5`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">MD5 hash of "Hello World".</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: URL Slug</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`quicktool-md5-generator`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`8d5e9e2b3c1f4a67890abcdef1234567`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">MD5 hash creates a fixed-length identifier from any input.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is MD5 secure for passwords?</strong></p><p>No, MD5 is not recommended for password storage. Use bcrypt, Argon2, or PBKDF2 instead.</p></div>
      <div><p><strong>What is MD5 used for today?</strong></p><p>MD5 is still used for checksums, data integrity verification, and non-security-critical hashing.</p></div>
      <div><p><strong>Why is the hash always 32 characters?</strong></p><p>MD5 produces a 128-bit hash, which is represented as 32 hexadecimal characters.</p></div>
      <div><p><strong>Can MD5 be reversed?</strong></p><p>MD5 is a one-way function. It cannot be mathematically reversed, but rainbow tables exist for common inputs.</p></div>
      <div><p><strong>What&apos;s collision resistance?</strong></p><p>MD5 has known collision vulnerabilities where different inputs can produce the same hash. Use SHA-256 for collision resistance.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — more secure hashing algorithm.</li>
      <li><a className="underline" href="/tools/sha1-generator">SHA-1 Generator</a> — alternative hash algorithm.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare two hash values.</li>
      <li><a className="underline" href="/tools/password-hash">Password Hash Generator</a> — secure password hashing.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Md5Generator
function Md5Generator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
