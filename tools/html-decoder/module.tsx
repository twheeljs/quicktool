import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HtmlDecoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'html-decoder', name: 'HTML Decoder', description: 'Decode HTML entities to text', category: 'text', keywords: ['html','decode','entities'] } }

function Description(){return(<div><p>Turn HTML entities back into plain text.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste encoded text</li><li>Copy decoded output</li></ol></div>)}
function Example(){return(<div><pre>{`&lt;div&gt; &amp; &quot; -> <div> & "`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/html-encoder">HTML Encoder</a></li></ul>)}

export const Tool: ToolModule['Tool'] = HtmlDecoder
function HtmlDecoder(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

