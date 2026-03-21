import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { BytesConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'bytes-converter', name: 'Bytes Converter', description: 'Convert between B, KB, MB, GB, TB', category: 'dev', keywords: ['bytes','convert','storage','iec','si'] } }

function Description() { return (<div><p>Convert storage units across B, KB, MB, GB, and TB.</p><p>Toggle between binary (1024) and decimal (1000) units.</p></div>) }
function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Enter a value and unit.</li><li>Select 1024 or 1000 multiplier.</li><li>Copy the table output.</li></ol></div>) }
function Example() { return (<div><h3 className="text-base font-semibold">Example</h3><pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`1 MB (1024) → 1,048,576 B`}</pre></div>) }
function FAQ() { return (<div className="space-y-3"><div><p><strong>Which KB?</strong></p><p>Toggle 1000 (SI) or 1024 (IEC).</p></div></div>) }
function Related() { return (<ul className="list-disc pl-5 text-sm"><li><a className="underline" href="/tools/base-converter">Base Converter</a></li><li><a className="underline" href="/tools/temperature-converter">Temperature Converter</a></li></ul>) }

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
