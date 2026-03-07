import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RegexTester as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test JavaScript regular expressions against text',
    category: 'dev',
    keywords: ['regex', 'test', 'match']
  }
}

export const Tool: ToolModule['Tool'] = RegexTester
function RegexTester() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Experiment with JavaScript regular expressions and see live matches, indexes, and errors.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Pattern + flags input with validation</li>
        <li>Global and single‑match modes</li>
        <li>Readable list of matches and positions</li>
      </ul>
    </div>
  )
}

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Enter a pattern (e.g., <code>foo+</code>) and flags (e.g., <code>gi</code>).</li>
      <li>Paste test text and review the matches.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p><code>foo+</code> over “foobar foooo bar” finds “foo” and “foooo”.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>“Invalid pattern”?</strong></p><p>Check for bad escapes or unsupported syntax.</p></div>
    <div><p><strong>No matches?</strong></p><p>Try removing the <code>g</code> flag to see a single match.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/text-diff">Text Diff</a> — compare changes to patterns.</li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
