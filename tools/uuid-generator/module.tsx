import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UuidGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    description: 'Generate UUID v4 values',
    category: 'dev',
    keywords: ['uuid', 'id', 'random']
  }
}

export const Tool: ToolModule['Tool'] = UuidGenerator
function UuidGenerator() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Generate RFC 4122 version 4 UUIDs using secure browser randomness.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Standards‑compliant UUID v4</li>
      <li>One‑click generate and copy</li>
      <li>Runs locally in your browser</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Click Generate to create a new UUID.</li>
      <li>Click Copy to copy it to your clipboard.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p><code>123e4567-e89b-12d3-a456-426614174000</code></p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Unique?</strong></p><p>UUID v4 values are extremely unlikely to collide when generated with Web Crypto.</p></div>
    <div><p><strong>Deterministic?</strong></p><p>No, v4 is random. For deterministic IDs, use hashes or UUID v5.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/random-string-generator">Random String</a></li>
    <li><a className="underline" href="/tools/timestamp-converter">Timestamp Converter</a></li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
