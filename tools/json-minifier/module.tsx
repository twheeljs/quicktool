import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonMinifier as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return { slug: 'json-minifier', name: 'JSON Minifier', description: 'Minify JSON by removing whitespace', category: 'json', keywords: ['json','minify','compress'] }
}

function Description() { return (<div><p>The JSON Minifier removes unnecessary whitespace from JSON to reduce size.</p></div>) }
function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Paste JSON</li><li>Get minified output</li></ol></div>) }
function Example() { return (<div><pre>{`{"a":1}`}</pre></div>) }
function FAQ() { return (<div><p><strong>Is it safe?</strong> Runs locally.</p></div>) }
function Related() { return (<ul className="list-disc pl-5"><li><a href="/tools/json-formatter">JSON Formatter</a></li></ul>) }

export const Tool: ToolModule['Tool'] = JsonMinifier
function JsonMinifier() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }

