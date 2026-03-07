import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { SlugGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'slug-generator',
    name: 'Slug Generator',
    description: 'Create URL‑friendly slugs from text',
    category: 'text',
    keywords: ['slug', 'url', 'text']
  }
}

export const Tool: ToolModule['Tool'] = SlugGenerator
function SlugGenerator() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Create clean, URL‑friendly slugs by lowercasing, removing diacritics, and replacing non‑alphanumerics with dashes.</p>
    <h3 className="mt-4 text-base font-semibold">Key features</h3>
    <ul className="list-disc pl-5">
      <li>Unicode normalization with accent removal</li>
      <li>Collapse repeated dashes and trim edges</li>
    </ul>
  </div>
) }

function HowTo() { return (
  <div>
    <ol className="list-decimal pl-5">
      <li>Paste a title or phrase.</li>
      <li>Copy the generated slug from the preview.</li>
    </ol>
  </div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>“Crème Brûlée Recipe” → “creme-brulee-recipe”.</p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Uppercase letters?</strong></p><p>All letters are lowercased for stable URLs.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/case-converter">Case Converter</a></li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }
