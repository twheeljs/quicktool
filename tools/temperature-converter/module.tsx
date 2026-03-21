import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TemperatureConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'temperature-converter', name: 'Temperature Converter', description: 'Convert between °C, °F, and K', category: 'dev', keywords: ['temperature','convert','celsius','fahrenheit','kelvin'] } }

function Description() { return (<div><p>Convert temperatures between Celsius, Fahrenheit, and Kelvin with instant updates.</p><p>Useful for science, cooking, and weather conversions.</p></div>) }
function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Enter a value and unit.</li><li>Copy the JSON table.</li><li>Use “Sample” for demo values.</li></ol></div>) }
function Example() { return (<div><h3 className="text-base font-semibold">Example</h3><pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`0 °C → 32 °F → 273.15 K`}</pre></div>) }
function FAQ() { return (<div className="space-y-3"><div><p><strong>Negative values?</strong></p><p>Fully supported.</p></div></div>) }
function Related() { return (<ul className="list-disc pl-5 text-sm"><li><a className="underline" href="/tools/bytes-converter">Bytes Converter</a></li><li><a className="underline" href="/tools/base-converter">Base Converter</a></li></ul>) }

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
