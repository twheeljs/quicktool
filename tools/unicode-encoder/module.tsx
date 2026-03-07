import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UnicodeEncoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'unicode-encoder', name: 'Unicode Encoder', description: 'Convert text to \\uXXXX escapes', category: 'text', keywords: ['unicode','encode','escape'] } }

function Description(){return(<div><p>Encode characters into JavaScript-style Unicode escapes.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy escapes</li></ol></div>)}
function Example(){return(<div><pre>{`"A" -> \u0041`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/unicode-decoder">Unicode Decoder</a></li></ul>)}

export const Tool: ToolModule['Tool'] = UnicodeEncoder
function UnicodeEncoder(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

