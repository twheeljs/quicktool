import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonSchemaValidator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'json-schema-validator', name: 'JSON Schema Validator', description: 'Validate JSON against a simple JSON Schema', category: 'json', keywords: ['json','schema','validate'] } }

function Description(){return(<div><p>Validate a JSON document against a minimal subset of JSON Schema (type + required).</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste schema</li><li>Paste JSON</li><li>Review errors</li></ol></div>)}
function Example(){return(<div><pre>{`{"type":"object","required":["name"]} vs {}`}</pre></div>)}
function FAQ(){return(<div><p>Lightweight in-browser validation.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/json-validator">JSON Validator</a></li></ul>)}

export const Tool: ToolModule['Tool'] = JsonSchemaValidator
function JsonSchemaValidator(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

