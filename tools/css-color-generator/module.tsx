import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CssColorGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'css-color-generator',
    name: 'CSS Color Generator',
    description: 'Generate CSS color values in all formats',
    category: 'color',
    keywords: ['css', 'color', 'generator', 'hex', 'rgb', 'hsl']
  }
}

function Description() {
  return (
    <div>
      <p>
        The CSS Color Generator creates CSS color values in all standard formats. Enter a color and get HEX, RGB, RGBA, HSL, HSLA, and named color values ready to use in your stylesheets.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Convert colors to all CSS formats</li>
        <li>Generate HEX, RGB, RGBA, HSL, HSLA</li>
        <li>Support for alpha/transparency</li>
        <li>Named color matching</li>
        <li>One-click copy for each format</li>
        <li>CSS custom property output</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Converting between CSS color formats</li>
        <li>Adding transparency to colors</li>
        <li>Creating CSS variables</li>
        <li>Finding named color equivalents</li>
        <li>Quick format conversion for stylesheets</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All color operations happen locally in your browser. No data is sent anywhere.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter a color using the color picker or input a value.</li>
        <li>Adjust the alpha/transparency if needed.</li>
        <li>View all CSS format conversions.</li>
        <li>Click "Copy" next to any format to copy it.</li>
        <li>Use the CSS variable output for reusable styles.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use HEX for simplicity and wide compatibility.</li>
        <li>Use RGB/HSL when you need to manipulate colors programmatically.</li>
        <li>Use RGBA/HSLA for transparency effects.</li>
        <li>Named colors are limited to 147 predefined names.</li>
        <li>CSS variables make it easy to update colors project-wide.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Named color shows "None"</strong> → The color doesn&apos;t have an exact named color equivalent.</li>
        <li><strong>Alpha not working</strong> → Make sure you&apos;re using RGBA or HSLA format, not solid HEX.</li>
        <li><strong>Color looks different</strong> → Check for typos in the input value.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Solid Color Conversion</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Color: #3b82f6
Alpha: 1 (solid)`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`HEX: #3b82f6
RGB: rgb(59, 130, 246)
HSL: hsl(217, 91%, 60%)
Named: dodgerblue`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">All CSS formats for a solid blue color.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Transparent Color</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Color: #3b82f6
Alpha: 0.5 (50% transparent)`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`RGBA: rgba(59, 130, 246, 0.5)
HSLA: hsla(217, 91%, 60%, 0.5)
HEX with alpha: #3b82f680`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">CSS formats for a semi-transparent blue.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What&apos;s the difference between RGB and HSL?</strong></p><p>RGB mixes red, green, and blue light. HSL describes colors by hue, saturation, and lightness, which is more intuitive for adjustments.</p></div>
      <div><p><strong>When should I use RGBA vs HSLA?</strong></p><p>Both support transparency. Use whichever format you&apos;re more comfortable with. HSLA makes it easier to adjust lightness.</p></div>
      <div><p><strong>What is HEX with alpha?</strong></p><p>8-digit HEX (#RRGGBBAA) is a newer format that includes transparency. Not supported in older browsers.</p></div>
      <div><p><strong>Why use CSS variables?</strong></p><p>CSS variables (--color-primary) let you define colors once and reuse them, making updates easier.</p></div>
      <div><p><strong>Are named colors reliable?</strong></p><p>Yes, there are 147 named colors in CSS. However, they&apos;re limited to specific values, so most colors won&apos;t have exact matches.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/color-picker">Color Picker</a> — select colors visually.</li>
      <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a> — convert HEX to RGB format.</li>
      <li><a className="underline" href="/tools/rgba-converter">RGBA Converter</a> — convert colors with transparency.</li>
      <li><a className="underline" href="/tools/palette-generator">Palette Generator</a> — create color palettes.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = CssColorGenerator
function CssColorGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
