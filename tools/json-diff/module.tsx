import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonDiff as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'json-diff', name: 'JSON Diff', description: 'Compare two JSON documents', category: 'json', keywords: ['json','diff','compare'] } }

function Description(){return(<div><p>See additions and removals between two JSON inputs.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste left and right JSON</li><li>Review differences</li></ol></div>)}
function Example(){return(<div><pre>{`{"a":1} vs {"a":1,"b":2}`}</pre></div>)}
function FAQ(){return(<div><p>Whitespace ignored by parsing.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/text-diff">Text Diff</a></li></ul>)}

export const Tool: ToolModule['Tool'] = JsonDiff
function JsonDiff(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

