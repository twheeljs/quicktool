import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonViewer as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Pretty‑print and explore JSON',
    category: 'json',
    keywords: ['json', 'format', 'viewer']
  }
}

function Description() {
  return <p>Paste JSON on the left to see a formatted preview on the right.</p>
}

function HowTo() {
  return (
    <ol>
      <li>Paste your JSON into the input.</li>
      <li>Fix any syntax errors highlighted by the preview.</li>
      <li>Copy the formatted output.</li>
    </ol>
  )
}

function Example() {
  return (
    <pre className="bg-gray-50 p-3 rounded border overflow-auto">
{`{"name":"ToolHub","tools":[{"name":"JSON Viewer"}]}`}
    </pre>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/base64-decode">Base64 Decode</a></li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = JsonViewer
export { Description, HowTo, Example, Related }
function JsonViewer() {
  return <ToolClient />
}
