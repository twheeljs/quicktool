import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UnitConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between measurement units',
    category: 'data',
    keywords: ['unit', 'convert', 'measurement', 'length', 'weight', 'temperature']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert between different measurement units including length, weight, temperature,
        volume, area, speed, and more. Enter a value and instantly see conversions across
        multiple units in the same category.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Multiple unit categories (length, weight, temperature, etc.)</li>
        <li>Real-time conversion</li>
        <li>Common and scientific units</li>
        <li>Copy results with one click</li>
        <li>Formula reference</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Select a unit category (Length, Weight, etc.).</li>
        <li>Enter the value you want to convert.</li>
        <li>Choose the source unit.</li>
        <li>View all conversions in the results.</li>
        <li>Copy any result you need.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Convert 100 kilometers:</p>
      <ul className="list-disc pl-5 text-sm mt-2">
        <li>62.137 miles</li>
        <li>109,361 yards</li>
        <li>328,084 feet</li>
        <li>100,000 meters</li>
      </ul>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What unit categories are available?</strong></p><p>Length, weight, temperature, volume, area, speed, time, data storage, and pressure.</p></div>
      <div><p><strong>How accurate are the conversions?</strong></p><p>Conversions use standard conversion factors with high precision. Results are rounded for readability.</p></div>
      <div><p><strong>Can I convert between imperial and metric?</strong></p><p>Yes, both systems are supported and can be converted between each other.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/temperature-converter">Temperature Converter</a> - dedicated temperature conversion.</li>
      <li><a className="underline" href="/tools/bytes-converter">Bytes Converter</a> - convert data sizes.</li>
      <li><a className="underline" href="/tools/base-converter">Base Converter</a> - convert number bases.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
