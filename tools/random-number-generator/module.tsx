import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RandomNumberGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'random-number-generator',
    name: 'Random Number Generator',
    description: 'Generate random integers within a range',
    category: 'dev',
    keywords: ['random', 'number', 'range']
  }
}

export const Tool: ToolModule['Tool'] = RandomNumberGenerator
function RandomNumberGenerator() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Generate uniformly distributed random integers using the Web Crypto API with configurable minimum, maximum, and count. Optionally enforce uniqueness.</p>
  </div>
) }

function HowTo() { return (
  <div><ol className="list-decimal pl-5"><li>Set min/max and how many numbers.</li><li>Toggle unique if needed, then Generate.</li></ol></div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>Range 1–100, count 5 → <code>37, 8, 92, 14, 53</code></p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Distribution?</strong></p><p>Numbers are uniform modulo the range from secure bytes.</p></div>
    <div><p><strong>Duplicates?</strong></p><p>Enable unique to avoid repeats (limited by range size).</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/random-string-generator">Random String</a> — generate tokens.</li>
    <li><a className="underline" href="/tools/uuid-generator">UUID Generator</a> — standard IDs.</li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }

