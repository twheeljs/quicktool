import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RgbaConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'rgba-converter', name: 'RGBA Converter', description: 'Convert between RGBA and HEX with alpha', category: 'dev', keywords: ['color','rgba','hex','alpha'] } }

function Description() {
  return (
    <div>
      <p>Convert <code>rgba(r,g,b,a)</code> to <code>#RRGGBBAA</code> and back with alpha preserved.</p>
      <p>Useful for CSS color authoring and design handoff.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Round‑trip RGBA ↔ HEXA</li>
        <li>Alpha rounding option</li>
        <li>Copy output quickly</li>
      </ul>
    </div>
  )
}

function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Paste <code>rgba()</code> or <code>#RRGGBBAA</code>.</li><li>Copy the converted value.</li><li>Use “Sample” to try a demo.</li></ol></div>) }

function Example() { return (<div><h3 className="text-base font-semibold">Example</h3><pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`rgba(51,102,255,0.5) → #3366ff80`}</pre></div>) }

function FAQ() { return (<div className="space-y-3"><div><p><strong>Short hex?</strong></p><p>Use full 8‑digit hex for alpha support.</p></div></div>) }

function Related() { return (<ul className="list-disc pl-5 text-sm"><li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li><li><a className="underline" href="/tools/rgb-to-hex">RGB to HEX</a></li></ul>) }

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
