import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { WordCounter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, characters, and lines',
    category: 'text',
    keywords: ['word', 'count', 'text']
  }
}

export const Tool: ToolModule['Tool'] = WordCounter
function WordCounter() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Count words, characters (with and without spaces), and lines for any text.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Real‑time stats while you type</li>
      <li>Local persistence and accessible inputs</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Paste text in the editor.</li>
      <li>Read the counters below the input.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>“Hello world” → 2 words, 11 characters, 1 line.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>How are words counted?</strong></p><p>Words are tokens separated by whitespace.</p></div>
    <div><p><strong>Newlines?</strong></p><p>Each newline increases the line count by one.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/character-counter">Character Counter</a></li>
    <li><a className="underline" href="/tools/text-sorter">Text Sorter</a></li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
