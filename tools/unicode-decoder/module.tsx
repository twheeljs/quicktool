import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UnicodeDecoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'unicode-decoder', name: 'Unicode Decoder', description: 'Decode \\uXXXX escapes to text', category: 'text', keywords: ['unicode','decode','escape'] } }

function Description(){return(<div><p>Decode JavaScript-style Unicode escapes into characters.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste escapes</li><li>Copy text</li></ol></div>)}
function Example(){return(<div><pre>{`\u0041 -> A`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/unicode-encoder">Unicode Encoder</a></li></ul>)}

export const Tool: ToolModule['Tool'] = UnicodeDecoder
function UnicodeDecoder(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

