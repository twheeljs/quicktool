import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RandomTextGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'random-text-generator', name: 'Random Text Generator', description: 'Generate random lorem-like text', category: 'text', keywords: ['random','text','generator'] } }

function Description(){return(<div><p>Create random text blocks for testing layouts.</p></div>)}
function HowTo(){return(<div><ol className="list-decimal pl-5"><li>Choose length</li><li>Copy output</li></ol></div>)}
function Example(){return(<div><pre>{`Lorem ipsum...`}</pre></div>)}
function FAQ(){return(<div><p>Runs locally; not real Latin.</p></div>)}
function Related(){return(<ul className="list-disc pl-5"><li><a href="/tools/random-string-generator">Random String</a></li></ul>)}

export const Tool: ToolModule['Tool'] = RandomTextGenerator
function RandomTextGenerator(){return <ToolClient/>}

export { Description, HowTo, Example, FAQ, Related }

