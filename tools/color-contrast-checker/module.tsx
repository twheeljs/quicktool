import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ContrastChecker as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'color-contrast-checker', name: 'Contrast Checker', description: 'Check contrast ratio and WCAG levels', category: 'dev', keywords: ['color','contrast','wcag','accessibility'] } }

function Description() {
  return (
    <div>
      <p>Evaluate foreground/background color contrast and see WCAG AA/AAA pass/fail results.</p>
      <p>Use it to verify buttons, text, and UI elements meet accessibility guidelines.</p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Computes contrast ratio using relative luminance</li>
        <li>Shows AA/AAA for normal and large text</li>
        <li>Copy results for documentation</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Related tools</h3>
      <ul className="list-disc pl-5">
        <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a></li>
        <li><a className="underline" href="/tools/random-color">Random Color</a></li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter foreground and background hex colors.</li>
        <li>Click “Copy Output” to copy the ratio and pass/fail states.</li>
        <li>Use “Sample” to load demo combinations.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`#000000 on #ffffff → 21.00:1 (AA/AAA pass)`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Large text threshold?</strong></p><p>WCAG defines ≥14pt bold or ≥18pt normal as large.</p></div>
      <div><p><strong>Why fail on colors I like?</strong></p><p>Adjust lightness/chroma to improve ratio while keeping hue.</p></div>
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
