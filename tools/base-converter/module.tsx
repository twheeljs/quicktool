import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { BaseConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'base-converter', name: 'Base Converter', description: 'Convert numbers between bases 2–36', category: 'dev', keywords: ['number','base','convert','radix'] } }

function Description() { return (<div><p>Convert integers between different numeral bases from 2 to 36.</p><p>Great for quick base math and debugging IDs.</p></div>) }
function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Enter a value and from/to bases.</li><li>Copy the converted value.</li><li>Use “Sample” to try a demo.</li></ol></div>) }
function Example() { return (<div><h3 className="text-base font-semibold">Example</h3><pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`ff (base 16) → 255 (base 10)`}</pre></div>) }
function FAQ() { return (<div className="space-y-3"><div><p><strong>Fractions?</strong></p><p>This converter handles integers only.</p></div></div>) }
function Related() { return (<ul className="list-disc pl-5 text-sm"><li><a className="underline" href="/tools/bytes-converter">Bytes Converter</a></li><li><a className="underline" href="/tools/temperature-converter">Temperature Converter</a></li></ul>) }

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
