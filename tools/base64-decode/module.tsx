import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { Base64Decode as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'base64-decode',
    name: 'Base64 Decode',
    description: 'Decode Base64 strings to text',
    category: 'text',
    keywords: ['base64', 'decode', 'text']
  }
}

function Description() {
  return <p>Convert Base64‑encoded strings back to readable text.</p>
}

function HowTo() {
  return (
    <ol>
      <li>Paste your Base64 string into the input.</li>
      <li>Get the decoded output on the right.</li>
    </ol>
  )
}

function FAQ() {
  return (
    <div>
      <p><strong>Why do I see "Invalid Base64"?</strong> The input may contain characters outside the Base64 alphabet or incorrect padding.</p>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-viewer">JSON Viewer</a></li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = Base64Decode
export { Description, HowTo, FAQ, Related }
function Base64Decode() {
  return <ToolClient />
}
