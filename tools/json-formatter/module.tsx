import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonFormatter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format JSON with consistent indentation',
    category: 'json',
    keywords: ['json', 'format', 'pretty']
  }
}

export const Tool: ToolModule['Tool'] = JsonFormatter
function JsonFormatter() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Format JSON with two‑space indentation and instant validation to make payloads easy to scan.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Strict parsing with clear error messages</li>
        <li>Two‑panel input/output with Copy/Clear/Sample</li>
        <li>Local persistence, no servers</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste JSON on the left.</li>
        <li>Fix any syntax errors shown on the right.</li>
        <li>Copy formatted JSON when it looks correct.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Input:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`{"a":1,"b":[2,3]}`}</pre>
      <p>Output:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`{
  "a": 1,
  "b": [
    2,
    3
  ]
}`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why invalid?</strong></p><p>Ensure double‑quoted keys and no trailing commas.</p></div>
      <div><p><strong>Large inputs?</strong></p><p>Very large JSON may take a moment to render; formatting is still local.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-validator">JSON Validator</a> — check validity only.</li>
      <li><a className="underline" href="/tools/json-diff">JSON Diff</a> — compare two documents.</li>
      <li><a className="underline" href="/tools/json-minifier">JSON Minifier</a> — compact output for transport.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
