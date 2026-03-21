import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HslConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'hsl-converter', name: 'HSL Converter', description: 'Convert between HSL and RGB', category: 'dev', keywords: ['color','hsl','rgb','converter'] } }

function Description() {
  return (
    <div>
      <p>Convert HSL color values to RGB and preview the result.</p>
      <p>Great for translating design tokens into CSS color functions.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Converts HSL to RGB accurately</li>
        <li>Live preview swatch</li>
        <li>Copy output quickly</li>
      </ul>
    </div>
  )
}

function HowTo() { return (<div><ol className="list-decimal pl-5"><li>Enter H, S, and L values.</li><li>Copy the RGB string.</li><li>Use “Sample” to try a demo.</li></ol></div>) }

function Example() { return (<div><h3 className="text-base font-semibold">Example</h3><pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`hsl(220, 60%, 50%) → rgb(51, 102, 255)`}</pre></div>) }

function FAQ() { return (<div className="space-y-3"><div><p><strong>Ranges?</strong></p><p>Hue 0–360; Saturation/Lightness 0–100.</p></div></div>) }

function Related() { return (<ul className="list-disc pl-5 text-sm"><li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li><li><a className="underline" href="/tools/rgb-to-hex">RGB to HEX</a></li></ul>) }

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
