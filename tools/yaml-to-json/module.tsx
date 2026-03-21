import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { YamlToJson as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'yaml-to-json',
    name: 'YAML to JSON',
    description: 'Convert YAML to JSON format',
    category: 'data',
    keywords: ['yaml', 'json', 'convert', 'config', 'yml']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert YAML configuration files to JSON format. Paste your YAML content
        and get properly formatted JSON output. Useful for converting configuration
        files, API definitions, or any YAML data to JSON.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Parse YAML to JSON</li>
        <li>Support for nested structures</li>
        <li>Handle arrays and objects</li>
        <li>Format options (indentation)</li>
        <li>Real-time conversion</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your YAML content in the input area.</li>
        <li>The JSON output is generated automatically.</li>
        <li>Adjust indentation if needed.</li>
        <li>Copy the JSON for your use.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>YAML:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`name: QuickTool
version: 1.0
features:
  - json
  - yaml
  - xml`}</pre>
      <p className="mt-2">JSON:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`{
  "name": "QuickTool",
  "version": 1,
  "features": ["json", "yaml", "xml"]
}`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What YAML features are supported?</strong></p><p>Basic YAML including objects, arrays, strings, numbers, booleans, and nested structures.</p></div>
      <div><p><strong>What about anchors and aliases?</strong></p><p>Basic anchor/alias support is included. Complex YAML features may require a specialized library.</p></div>
      <div><p><strong>Why is my YAML not converting?</strong></p><p>Check for indentation errors. YAML is sensitive to whitespace and requires consistent indentation.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-to-yaml">JSON to YAML</a> - convert JSON to YAML.</li>
      <li><a className="underline" href="/tools/json-formatter">JSON Formatter</a> - format JSON.</li>
      <li><a className="underline" href="/tools/json-validator">JSON Validator</a> - validate JSON.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
