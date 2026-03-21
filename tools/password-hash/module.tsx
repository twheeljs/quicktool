import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { PasswordHash as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'password-hash',
    name: 'Password Hash Generator',
    description: 'Generate secure password hashes with salt',
    category: 'crypto',
    keywords: ['password', 'hash', 'secure', 'salt']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Password Hash Generator creates secure password hashes using modern algorithms with automatic salt generation. Designed specifically for secure password storage in applications.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Secure hashing algorithms</li>
        <li>Automatic salt generation</li>
        <li>Configurable iterations</li>
        <li>Industry best practices</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>User password storage</li>
        <li>Application authentication</li>
        <li>Secure credential management</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All hashing happens locally. Passwords are never transmitted.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your password.</li>
        <li>Configure iterations (higher = more secure).</li>
        <li>Generate the secure hash.</li>
        <li>Store the hash securely.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example</h3>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Password: MySecurePassword!
Algorithm: PBKDF2-SHA256
Iterations: 100000
Salt: Auto-generated`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why salt passwords?</strong></p><p>Salt prevents rainbow table attacks and ensures identical passwords have different hashes.</p></div>
      <div><p><strong>How many iterations?</strong></p><p>100,000+ iterations recommended. Higher values increase security but slow down hashing.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/bcrypt-generator">Bcrypt Generator</a> — bcrypt password hashing.</li>
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — general hashing.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = PasswordHash
function PasswordHash() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
