import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonToCsv as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'json-to-csv', name: 'JSON to CSV', description: 'Convert JSON arrays to CSV', category: 'json', keywords: ['json','csv','convert'] } }

function Description(){return(<div><p>Convert arrays of objects into CSV text.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste JSON array</li><li>Copy CSV</li></ol></div>)}
function Example(){return(<div><pre>{`[{"a":1},{"a":2}] -> a\n1\n2`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/csv-to-json">CSV to JSON</a></li></ul>)}

export const Tool: ToolModule['Tool'] = JsonToCsv
function JsonToCsv(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

