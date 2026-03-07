import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RemoveDuplicateLines as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'remove-duplicate-lines', name: 'Duplicate Line Remover', description: 'Remove duplicate lines from text', category: 'text', keywords: ['duplicate','lines','remove'] } }

function Description(){return(<div><p>Remove duplicate lines while preserving order (first occurrence kept).</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste lines</li><li>Copy cleaned output</li></ol></div>)}
function Example(){return(<div><pre>{`a\na -> a`}</pre></div>)}
function FAQ(){return(<div><p>Local only.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/text-sorter">Text Sorter</a></li></ul>)}

export const Tool: ToolModule['Tool'] = RemoveDuplicateLines
function RemoveDuplicateLines(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

