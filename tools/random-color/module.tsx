import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { RandomColor as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'random-color', name: 'Random Color', description: 'Generate random colors and copy hex', category: 'dev', keywords: ['color','random','hex','palette'] } }

function Description() {
  return (
    <div>
      <p>Generate random hex colors for quick inspiration and copy them to your clipboard.</p>
      <p>Use pastel mode for softer tones when designing UI palettes.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>One‑click generate and copy</li>
        <li>Pastel option for softer colors</li>
        <li>Local persistence of last color and option</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Related tools</h3>
      <ul className="list-disc pl-5">
        <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li>
        <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a></li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Click “Generate” to pick a color.</li>
        <li>Toggle “Pastel” if you want softer tones.</li>
        <li>Click “Copy Output” to copy the hex.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`#3ea7f2`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Hex only?</strong></p><p>This tool focuses on hex; convert to RGB with HEX to RGB.</p></div>
      <div><p><strong>Pastel generation?</strong></p><p>Pastel biases each channel toward mid/high values.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li>
      <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a></li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
