import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { BinaryToText as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'binary-to-text', name: 'Binary to Text', description: 'Convert 8‑bit binary to text', category: 'text', keywords: ['binary','text','convert'] } }

function Description(){return(<div><p>Convert space‑separated 8‑bit binary into text using UTF‑8 decoding.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste binary (e.g., 01000001 01000010)</li><li>Copy text</li></ol></div>)}
function Example(){return(<div><pre>{`01000001 -> A`}</pre></div>)}
function FAQ(){return(<div><p>Groups of 8 bits only.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/text-to-binary">Text to Binary</a></li></ul>)}

export const Tool: ToolModule['Tool'] = BinaryToText
function BinaryToText(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

