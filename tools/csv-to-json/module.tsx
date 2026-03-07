import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CsvToJson as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'csv-to-json', name: 'CSV to JSON', description: 'Convert CSV rows to JSON', category: 'json', keywords: ['csv','json','convert'] } }

function Description(){return(<div><p>Turn CSV text into arrays of objects.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste CSV</li><li>Copy JSON</li></ol></div>)}
function Example(){return(<div><pre>{`a\n1\n2 -> [{"a":"1"},{"a":"2"}]`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/json-to-csv">JSON to CSV</a></li></ul>)}

export const Tool: ToolModule['Tool'] = CsvToJson
function CsvToJson(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

