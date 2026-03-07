import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonValidator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-validator',
    name: 'JSON Validator',
    description: 'Validate JSON and show parse errors',
    category: 'json',
    keywords: ['json', 'validate', 'syntax']
  }
}

export const Tool: ToolModule['Tool'] = JsonValidator
function JsonValidator() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Validate JSON quickly and see clear error messages when the syntax is incorrect.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Instant parse feedback</li>
        <li>Two‑panel layout focused on validity</li>
        <li>No network calls, local only</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste JSON on the left.</li>
        <li>Read the validity status on the right.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Invalid input triggers an error message, guiding you to fix quotes, commas, or brackets.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why invalid?</strong></p><p>JSON requires double quotes for keys and strings; trailing commas are not allowed.</p></div>
      <div><p><strong>Does this format too?</strong></p><p>Use <a className="underline" href="/tools/json-formatter">JSON Formatter</a> for formatting.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-formatter">JSON Formatter</a></li>
      <li><a className="underline" href="/tools/json-minifier">JSON Minifier</a></li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
