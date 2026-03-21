import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HexToRgb as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'hex-to-rgb', name: 'HEX to RGB', description: 'Convert hex color codes to RGB/A', category: 'dev', keywords: ['color','hex','rgb','converter'] } }

function Description() {
  return (
    <div>
      <p>Convert <code>#RRGGBB</code> or shorthand <code>#RGB</code> hex colors to RGB and RGBA values for quick use.</p>
      <p>Use this when translating design tokens or inspecting theme values.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Supports <code>#RGB</code> and <code>#RRGGBB</code></li>
        <li>Shows RGB and RGBA forms</li>
        <li>Copy result with one click</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Related tools</h3>
      <ul className="list-disc pl-5">
        <li><a className="underline" href="/tools/rgb-to-hex">RGB to HEX</a> — convert in the other direction.</li>
        <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a> — verify accessibility.</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a hex color like <code>#3366ff</code>.</li>
        <li>Copy the displayed RGB or RGBA value.</li>
        <li>Use “Sample” to try a demo color.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`#3366ff → rgb(51, 102, 255)`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Invalid hex?</strong></p><p>Ensure <code>#</code> followed by 3 or 6 hex digits.</p></div>
      <div><p><strong>Alpha channel?</strong></p><p>Output includes RGBA with alpha 1.0.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/rgb-to-hex">RGB to HEX</a> — reverse conversion.</li>
      <li><a className="underline" href="/tools/random-color">Random Color</a> — explore sample colors.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
