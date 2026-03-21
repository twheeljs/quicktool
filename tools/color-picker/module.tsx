import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ColorPicker as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'color-picker',
    name: 'Color Picker',
    description: 'Pick colors and get HEX, RGB, HSL values',
    category: 'color',
    keywords: ['color', 'picker', 'hex', 'rgb', 'hsl']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Color Picker tool helps you select and convert colors between different formats. Choose any color and instantly get its HEX, RGB, HSL, and CSS values. Perfect for designers, developers, and anyone working with colors.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Visual color picker with hue slider</li>
        <li>Instant conversion between formats</li>
        <li>Copy values with one click</li>
        <li>HEX, RGB, HSL, and CSS output</li>
        <li>Input manual color values</li>
        <li>Color history for recent selections</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Designing websites and applications</li>
        <li>Matching colors from designs</li>
        <li>Converting between color formats</li>
        <li>Creating consistent color schemes</li>
        <li>CSS and style development</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All color operations happen locally in your browser. No data is sent anywhere.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Click on the color preview to open the color picker.</li>
        <li>Select your desired color using the visual picker.</li>
        <li>Adjust hue, saturation, and lightness as needed.</li>
        <li>View the color values in all formats.</li>
        <li>Click "Copy" next to any format to copy the value.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Use HEX for web development (#RRGGBB format).</li>
        <li>RGB is useful for programming and calculations.</li>
        <li>HSL makes it easy to create color variations.</li>
        <li>CSS values can be pasted directly into stylesheets.</li>
        <li>Use the <a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a> converter for format conversion.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Color looks different</strong> → Different screens may display colors differently. Calibrate your monitor for accuracy.</li>
        <li><strong>HEX not working in CSS</strong> → Make sure to include the # prefix in your CSS.</li>
        <li><strong>Need transparency</strong> → Use the <a className="underline" href="/tools/rgba-converter">RGBA Converter</a> for alpha values.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Primary Blue</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`Color selection: Bright blue`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`HEX: #3b82f6
RGB: rgb(59, 130, 246)
HSL: hsl(217, 91%, 60%)
CSS: #3b82f6`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Standard primary blue color with all format conversions.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Custom Color</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`HEX input: #ff6b35`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto text-sm">{`HEX: #ff6b35
RGB: rgb(255, 107, 53)
HSL: hsl(16, 100%, 60%)
CSS: #ff6b35`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Orange color converted to all formats.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What&apos;s the difference between HEX and RGB?</strong></p><p>HEX is a hexadecimal representation used in CSS and design tools. RGB shows the red, green, blue values separately, useful for calculations.</p></div>
      <div><p><strong>When should I use HSL?</strong></p><p>HSL (Hue, Saturation, Lightness) is great for creating color variations by adjusting individual properties.</p></div>
      <div><p><strong>Can I input my own color values?</strong></p><p>Yes, you can paste any HEX, RGB, or HSL value to convert it to other formats.</p></div>
      <div><p><strong>Why does my color look different on another device?</strong></p><p>Different screens have different color profiles. Use color calibration for consistent results.</p></div>
      <div><p><strong>How do I add transparency?</strong></p><p>Use RGBA or HSLA format, or the <a className="underline" href="/tools/rgba-converter">RGBA Converter</a> to add alpha values.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/hex-to-rgb">HEX to RGB</a> — convert HEX colors to RGB format.</li>
      <li><a className="underline" href="/tools/rgb-to-hex">RGB to HEX</a> — convert RGB colors to HEX format.</li>
      <li><a className="underline" href="/tools/rgba-converter">RGBA Converter</a> — convert colors with transparency.</li>
      <li><a className="underline" href="/tools/palette-generator">Palette Generator</a> — create color palettes from a base color.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ColorPicker
function ColorPicker() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
