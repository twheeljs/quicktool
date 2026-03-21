import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { PaletteGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'palette-generator',
    name: 'Palette Generator',
    description: 'Generate color palettes from a base color',
    category: 'color',
    keywords: ['palette', 'color', 'scheme', 'generator']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Palette Generator creates harmonious color palettes from a base color. Choose from different palette types like complementary, analogous, triadic, and more. Perfect for designers and developers building consistent color schemes.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Multiple palette types (complementary, analogous, triadic, etc.)</li>
        <li>Base color selection with color picker</li>
        <li>Automatic color harmony calculation</li>
        <li>Export palette as CSS or JSON</li>
        <li>Lightness variations for each color</li>
        <li>One-click copy for each color</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Creating website color schemes</li>
        <li>Designing brand colors</li>
        <li>Building UI component libraries</li>
        <li>Generating theme variations</li>
        <li>Finding complementary accent colors</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All palette generation happens locally in your browser. No data is sent anywhere.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Select a base color using the color picker.</li>
        <li>Choose a palette type from the options.</li>
        <li>Adjust the number of colors if needed.</li>
        <li>View the generated palette with variations.</li>
        <li>Click any color to copy its HEX value.</li>
        <li>Export the full palette as CSS or JSON.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Complementary palettes have high contrast.</li>
        <li>Analogous palettes feel harmonious and calm.</li>
        <li>Triadic palettes offer balanced variety.</li>
        <li>Start with a color that represents your brand or mood.</li>
        <li>Use the <a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a> to ensure accessibility.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Colors don&apos;t look right</strong> → Try a different base color or palette type.</li>
        <li><strong>Need more variations</strong> → Adjust the lightness steps to generate more shades.</li>
        <li><strong>Palette too busy</strong> → Use monochromatic or analogous for simpler schemes.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Complementary Palette</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Base Color: #3b82f6 (Blue)
Type: Complementary`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Primary: #3b82f6
Complement: #f59e0b
Light variations included`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Blue with its orange complement creates high contrast.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Analogous Palette</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Base Color: #10b981 (Green)
Type: Analogous`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Colors: #06b6d4, #10b981, #84cc16
Harmonious neighboring hues`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Cyan, green, and lime create a natural harmony.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is a complementary palette?</strong></p><p>Colors directly opposite on the color wheel. Creates high contrast and vibrant look.</p></div>
      <div><p><strong>What is an analogous palette?</strong></p><p>Colors next to each other on the color wheel. Creates serene, comfortable designs.</p></div>
      <div><p><strong>What is a triadic palette?</strong></p><p>Three colors evenly spaced around the color wheel. Offers visual interest while maintaining balance.</p></div>
      <div><p><strong>How do I use these colors in my project?</strong></p><p>Copy individual HEX values or export the palette as CSS variables for your stylesheet.</p></div>
      <div><p><strong>Can I save my palette?</strong></p><p>Export as JSON to save and import later, or bookmark the page with your base color in the picker.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/color-picker">Color Picker</a> — select colors for your palette base.</li>
      <li><a className="underline" href="/tools/gradient-generator">Gradient Generator</a> — create gradients from palette colors.</li>
      <li><a className="underline" href="/tools/color-contrast-checker">Contrast Checker</a> — ensure accessible color combinations.</li>
      <li><a className="underline" href="/tools/random-color">Random Color</a> — generate random colors for inspiration.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = PaletteGenerator
function PaletteGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
