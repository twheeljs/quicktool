import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ReverseText as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'reverse-text', name: 'Text Reverser', description: 'Reverse the characters in text', category: 'text', keywords: ['reverse','text','utility'] } }

function Description(){return(<div><p>Reverse characters in a string; useful for quick transforms.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy reversed</li></ol></div>)}
function Example(){return(<div><pre>{`"abc" -> "cba"`}</pre></div>)}
function FAQ(){return(<div><p>Surrogate pairs handled via code points.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/text-sorter">Text Sorter</a></li></ul>)}

export const Tool: ToolModule['Tool'] = ReverseText
function ReverseText(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

