import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TextSorter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'text-sorter', name: 'Text Sorter', description: 'Sort lines ascending/descending/unique', category: 'text', keywords: ['sort','lines','text'] } }

function Description(){return(<div><p>Sort lines alphabetically with options for order and uniqueness.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Paste lines</li><li>Choose options</li></ol></div>)}
function Example(){return(<div><pre>{`b\na -> a\nb`}</pre></div>)}
function FAQ(){return(<div><p>Case-insensitive toggle included.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/remove-duplicate-lines">Duplicate Remover</a></li></ul>)}

export const Tool: ToolModule['Tool'] = TextSorter
function TextSorter(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

