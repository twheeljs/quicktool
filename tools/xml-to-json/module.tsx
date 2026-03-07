import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { XmlToJson as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'xml-to-json', name: 'XML to JSON', description: 'Convert simple XML to JSON', category: 'json', keywords: ['xml','json','convert'] } }

function Description(){return(<div><p>Parse basic XML into JSON.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste XML</li><li>Copy JSON</li></ol></div>)}
function Example(){return(<div><pre>{`<a>1</a> -> {"a":"1"}`}</pre></div>)}
function FAQ(){return(<div><p>Handles simple elements/arrays.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/json-to-xml">JSON to XML</a></li></ul>)}

export const Tool: ToolModule['Tool'] = XmlToJson
function XmlToJson(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

