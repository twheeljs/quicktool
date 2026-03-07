import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CharacterCounter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'character-counter', name: 'Character Counter', description: 'Count characters including/excluding spaces', category: 'text', keywords: ['character','count','text'] } }

function Description(){return(<div><p>Count characters quickly with or without whitespace.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Read counts</li></ol></div>)}
function Example(){return(<div><pre>{`"a b" -> 3 chars, 2 without spaces`}</pre></div>)}
function FAQ(){return(<div><p>All local.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/word-counter">Word Counter</a></li></ul>)}

export const Tool: ToolModule['Tool'] = CharacterCounter
function CharacterCounter(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

