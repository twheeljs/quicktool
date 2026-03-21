import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { GradientGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'gradient-generator',
    name: 'Gradient Generator',
    description: 'Create CSS gradients with a visual builder',
    category: 'color',
    keywords: ['gradient', 'css', 'color', 'background']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Gradient Generator helps you create beautiful CSS gradients with an intuitive visual interface. Build linear and radial gradients, add multiple color stops, and get ready-to-use CSS code for your projects.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Linear and radial gradient support</li>
        <li>Multiple color stops with drag-to-reorder</li>
        <li>Adjustable angle and direction</li>
        <li>Real-time preview</li>
        <li>Copy-ready CSS code</li>
        <li>Preset gradient templates</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Creating website backgrounds</li>
        <li>Designing buttons and UI elements</li>
        <li>Building hero sections</li>
        <li>CSS art and illustrations</li>
        <li>Quick gradient prototyping</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All gradient generation happens locally in your browser. No data is sent anywhere.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Choose between linear and radial gradient types.</li>
        <li>Add color stops by clicking on the gradient bar.</li>
        <li>Click any color stop to change its color.</li>
        <li>Drag stops to adjust their position.</li>
        <li>Set the angle for linear gradients.</li>
        <li>Copy the generated CSS code.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use 2-3 colors for clean, modern gradients.</li>
        <li>Subtle gradients work best for backgrounds.</li>
        <li>Match your brand colors for consistency.</li>
        <li>Test gradients on both light and dark content.</li>
        <li>Use the <a className="underline" href="/tools/color-picker">Color Picker</a> to find perfect colors.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Gradient appears banded</strong> → Add more color stops for smoother transitions.</li>
        <li><strong>CSS not working</strong> → Make sure to use the full background property, not just background-color.</li>
        <li><strong>Colors look different</strong> → Check your monitor calibration and browser color management.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Blue to Purple Gradient</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Type: Linear
Angle: 135deg
Colors: #667eea → #764ba2`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Popular diagonal gradient from blue to purple.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Radial Gradient</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Type: Radial
Shape: Circle
Colors: #fff → #000`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`background: radial-gradient(circle, #ffffff 0%, #000000 100%);`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Radial gradient creating a spotlight effect.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What&apos;s the difference between linear and radial gradients?</strong></p><p>Linear gradients transition along a straight line (with direction). Radial gradients radiate outward from a center point.</p></div>
      <div><p><strong>Can I use more than two colors?</strong></p><p>Yes! Add as many color stops as you need. Complex gradients with 3-5 colors are common.</p></div>
      <div><p><strong>Will gradients work in all browsers?</strong></p><p>Yes, CSS gradients are supported in all modern browsers. Very old browsers may need vendor prefixes.</p></div>
      <div><p><strong>How do I make a gradient transparent?</strong></p><p>Use rgba() or hsla() color values with alpha channel, or use the transparent keyword.</p></div>
      <div><p><strong>Can I animate gradients?</strong></p><p>CSS gradient animation is limited. Consider using background-position or multiple overlapping elements for animated effects.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/color-picker">Color Picker</a> — select colors for your gradient.</li>
      <li><a className="underline" href="/tools/palette-generator">Palette Generator</a> — create color palettes.</li>
      <li><a className="underline" href="/tools/css-color-generator">CSS Color Generator</a> — generate CSS color values.</li>
      <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a> — check text readability on gradients.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = GradientGenerator
function GradientGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
