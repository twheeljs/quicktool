import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HtmlEncoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'html-encoder', name: 'HTML Encoder', description: 'Escape HTML special characters to entities', category: 'text', keywords: ['html','encode','entities'] } }

function Description(){return(<div><p>Escape <code>&amp;</code>, <code>&lt;</code>, <code>&gt;</code>, quotes, and more into safe HTML entities.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste text</li><li>Copy encoded output</li></ol></div>)}
function Example(){return(<div><pre>{`<div> & " -> &lt;div&gt; &amp; &quot;`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/html-decoder">HTML Decoder</a></li></ul>)}

export const Tool: ToolModule['Tool'] = HtmlEncoder
function HtmlEncoder(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

