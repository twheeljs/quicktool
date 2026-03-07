import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonToXml as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'json-to-xml', name: 'JSON to XML', description: 'Convert simple JSON to XML', category: 'json', keywords: ['json','xml','convert'] } }

function Description(){return(<div><p>Transform basic JSON objects into XML.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste JSON</li><li>Copy XML</li></ol></div>)}
function Example(){return(<div><pre>{`{"a":1} -> <a>1</a>`}</pre></div>)}
function FAQ(){return(<div><p>Supports simple objects/arrays.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/xml-to-json">XML to JSON</a></li></ul>)}

export const Tool: ToolModule['Tool'] = JsonToXml
function JsonToXml(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

