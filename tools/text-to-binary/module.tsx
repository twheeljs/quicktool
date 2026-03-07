import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TextToBinary as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'text-to-binary', name: 'Text to Binary', description: 'Convert text to 8‑bit binary', category: 'text', keywords: ['binary','text','convert'] } }

function Description(){return(<div><p>Convert each character to its 8‑bit binary representation.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy binary</li></ol></div>)}
function Example(){return(<div><pre>{`A -> 01000001`}</pre></div>)}
function FAQ(){return(<div><p>ASCII/UTF‑8 bytes.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/binary-to-text">Binary to Text</a></li></ul>)}

export const Tool: ToolModule['Tool'] = TextToBinary
function TextToBinary(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

