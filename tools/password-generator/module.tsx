import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { PasswordGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'password-generator',
    name: 'Password Generator',
    description: 'Create strong passwords with custom rules',
    category: 'dev',
    keywords: ['password', 'generator', 'security']
  }
}

export const Tool: ToolModule['Tool'] = PasswordGenerator
function PasswordGenerator() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Generate secure passwords using the Web Crypto API with configurable length and character sets. Avoid ambiguous characters and ensure category diversity for added strength.</p>
      <ul className="list-disc pl-5 mt-2">
        <li>Crypto‑grade randomness</li>
        <li>Upper/lowercase, digits, symbols</li>
        <li>Options to avoid ambiguous characters</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Select length and character options.</li>
        <li>Enable “Require all selected types” for more robust output.</li>
        <li>Click Generate and Copy as needed.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Length 16, all sets → <code>Z7q!…</code></p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is it secure?</strong></p><p>Yes. It uses <code>crypto.getRandomValues</code> to generate high‑quality randomness in the browser.</p></div>
      <div><p><strong>What are ambiguous characters?</strong></p><p>Characters that are easily confused, like O/0, l/1/I. You can exclude them.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/random-string-generator">Random String</a> — flexible random strings.</li>
      <li><a className="underline" href="/tools/uuid-generator">UUID Generator</a> — standard unique IDs.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }

