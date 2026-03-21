import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { BcryptGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'bcrypt-generator',
    name: 'Bcrypt Generator',
    description: 'Generate secure bcrypt password hashes',
    category: 'crypto',
    keywords: ['bcrypt', 'password', 'hash', 'secure']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Bcrypt Generator creates secure password hashes using the bcrypt algorithm. Bcrypt is specifically designed for password storage, with built-in salting and configurable work factors to resist brute-force attacks.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Configurable cost/work factor</li>
        <li>Automatic salt generation</li>
        <li>Secure password hashing</li>
        <li>Industry-standard algorithm</li>
        <li>Resistant to rainbow table attacks</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Password storage for applications</li>
        <li>User authentication systems</li>
        <li>Secure credential management</li>
        <li>Database password storage</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All hashing happens locally in your browser. Your passwords are never transmitted.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter the password you want to hash.</li>
        <li>Set the cost factor (higher = more secure but slower).</li>
        <li>Click "Generate Hash" to create the bcrypt hash.</li>
        <li>Copy the hash for storage.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use cost 10-12 for production systems.</li>
        <li>Higher cost means slower hashing, which is better for security.</li>
        <li>Each hash includes a unique salt automatically.</li>
        <li>Never store plain-text passwords.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: Password Hashing</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Password: mySecurePassword123
Cost: 10`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`$2b$10$N9qP8WkX3mRtY5vB6hKjLmNpQrStUvWxYz...`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Bcrypt hash with embedded salt and cost factor.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is bcrypt?</strong></p><p>Bcrypt is a password hashing function designed specifically for secure password storage with built-in salting.</p></div>
      <div><p><strong>What cost factor should I use?</strong></p><p>Cost 10-12 is recommended for production. Higher values increase security but slow down hashing.</p></div>
      <div><p><strong>Why is bcrypt better than SHA-256 for passwords?</strong></p><p>Bcrypt is specifically designed for passwords with adaptive work factor, making brute-force attacks impractical.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — general-purpose hashing.</li>
      <li><a className="underline" href="/tools/password-hash">Password Hash Generator</a> — alternative password hashing.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = BcryptGenerator
function BcryptGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
