import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TextDiff as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'text-diff',
    name: 'Text Diff',
    description: 'Compare two texts and highlight added/removed lines',
    category: 'dev',
    keywords: ['diff', 'compare', 'text']
  }
}

export const Tool: ToolModule['Tool'] = TextDiff
function TextDiff() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Compare two texts and see which lines were added or removed.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Side‑by‑side inputs</li>
      <li>Added/removed line counts</li>
      <li>Runs locally in your browser</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Paste the left and right versions.</li>
      <li>Review counts and the diff listing.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>“hello\nworld” vs “hello\nToolHub” → + QuickTool, − world.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Character‑level diffs?</strong></p><p>This tool focuses on lines for speed and clarity.</p></div>
    <div><p><strong>Whitespace changes?</strong></p><p>Whitespace differences count as changes.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/regex-tester">Regex Tester</a></li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
