import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CaseConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'case-converter',
    name: 'Case Converter',
    description: 'Convert text to upper, lower, snake_case, kebab-case, camelCase, and more',
    category: 'text',
    keywords: ['case', 'convert', 'text']
  }
}

export const Tool: ToolModule['Tool'] = CaseConverter
function CaseConverter() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Convert text between uppercase, lowercase, snake_case, kebab-case, camelCase, and PascalCase.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Multiple case modes with instant preview</li>
      <li>Word splitting handles spaces, hyphens, and camelCase</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Paste text on the left.</li>
      <li>Select a mode and copy the output.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>“Hello world from ToolHub” → kebab-case → “hello-world-from-toolhub”.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Acronyms?</strong></p><p>Acronyms are lowercased in snake/kebab; adjust manually if needed.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/slug-generator">Slug Generator</a></li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
