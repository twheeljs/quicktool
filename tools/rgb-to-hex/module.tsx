import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RgbToHex as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'rgb-to-hex', name: 'RGB to HEX', description: 'Convert RGB/A to hex color codes', category: 'dev', keywords: ['color','rgb','hex','converter'] } }

function Description() {
  return (
    <div>
      <p>Convert <code>rgb(r, g, b)</code> values to <code>#RRGGBB</code> hex. Supports comma‑separated input and CSS <code>rgb()</code> syntax.</p>
      <p>Use this to translate design tokens or inspect computed styles.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Accepts <code>r,g,b</code> or <code>rgb(r,g,b)</code></li>
        <li>Uppercase/lowercase toggle for hex</li>
        <li>Copy with one click</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Related tools</h3>
      <ul className="list-disc pl-5">
        <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a> — reverse conversion.</li>
        <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a> — verify readability.</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter a value like <code>rgb(51, 102, 255)</code> or <code>51,102,255</code>.</li>
        <li>Toggle uppercase if your style guide requires it.</li>
        <li>Click “Copy Output”.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`rgb(51, 102, 255) → #3366ff`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Alpha supported?</strong></p><p>Alpha is ignored for hex output; supply <code>rgba()</code> to keep it in a separate tool.</p></div>
      <div><p><strong>Spaces allowed?</strong></p><p>Yes, common spacing works.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li>
      <li><a className="underline" href="/tools/random-color">Random Color</a></li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
