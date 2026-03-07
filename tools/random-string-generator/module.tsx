import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RandomStringGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'random-string-generator',
    name: 'Random String',
    description: 'Generate random strings with custom charset',
    category: 'dev',
    keywords: ['random', 'string', 'generator']
  }
}

export const Tool: ToolModule['Tool'] = RandomStringGenerator
function RandomStringGenerator() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Generate cryptographically strong random strings using a customizable character set (upper/lower/digits/symbols).</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Secure randomness via <code>crypto.getRandomValues</code></li>
        <li>Configurable length and character sets</li>
        <li>Copy output with one click</li>
      </ul>
      <p className="mt-2"><strong>Security note:</strong> suitable for tokens and identifiers, not a full password manager.</p>
    </div>
  )
}

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Select length and character options.</li>
      <li>Click Generate, then Copy.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>Length 16, A‑Z + a‑z + 0‑9 → <code>f3Qm…</code></p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Predictable?</strong></p><p>No, it uses Web Crypto for high‑quality randomness.</p></div>
    <div><p><strong>Include symbols?</strong></p><p>Enable the Symbols option to expand the charset.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/random-text-generator">Random Text</a> — generate lorem‑style sentences.</li>
    <li><a className="underline" href="/tools/uuid-generator">UUID Generator</a> — generate RFC 4122 IDs.</li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
