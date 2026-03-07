import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RemoveWhitespace as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'remove-whitespace', name: 'Whitespace Remover', description: 'Strip spaces, tabs, and newlines', category: 'text', keywords: ['whitespace','remove','cleanup'] } }

function Description(){return(<div><p>Remove all whitespace characters from text.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy cleaned output</li></ol></div>)}
function Example(){return(<div><pre>{`"a b" -> "ab"`}</pre></div>)}
function FAQ(){return(<div><p>Local only.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/remove-line-breaks">Remove Line Breaks</a></li></ul>)}

export const Tool: ToolModule['Tool'] = RemoveWhitespace
function RemoveWhitespace(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

