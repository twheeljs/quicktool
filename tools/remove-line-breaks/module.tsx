import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RemoveLineBreaks as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'remove-line-breaks', name: 'Line Break Remover', description: 'Remove line breaks from text', category: 'text', keywords: ['newline','remove','cleanup'] } }

function Description(){return(<div><p>Flatten multi‑line text by removing line breaks.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy single‑line output</li></ol></div>)}
function Example(){return(<div><pre>{`"a\nb" -> "ab"`}</pre></div>)}
function FAQ(){return(<div><p>Local only.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/remove-whitespace">Whitespace Remover</a></li></ul>)}

export const Tool: ToolModule['Tool'] = RemoveLineBreaks
function RemoveLineBreaks(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

