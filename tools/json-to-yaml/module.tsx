import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JsonToYaml as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'json-to-yaml',
    name: 'JSON to YAML',
    description: 'Convert JSON to YAML format',
    category: 'data',
    keywords: ['json', 'yaml', 'convert', 'config', 'yml']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert JSON data to YAML format. Paste your JSON content and get clean
        YAML output with proper indentation. Great for converting JSON configurations
        to more human-readable YAML format.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Convert JSON objects to YAML</li>
        <li>Handle nested structures</li>
        <li>Preserve arrays and objects</li>
        <li>Configurable indentation</li>
        <li>Real-time validation</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your JSON in the input area.</li>
        <li>The YAML output is generated automatically.</li>
        <li>Adjust indentation if needed.</li>
        <li>Copy the YAML for your use.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>JSON:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`{
  "name": "QuickTool",
  "version": 1,
  "features": ["json", "yaml", "xml"]
}`}</pre>
      <p className="mt-2">YAML:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`name: QuickTool
version: 1
features:
  - json
  - yaml
  - xml`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Why use YAML over JSON?</strong></p><p>YAML is more human-readable and supports comments. It's often used for configuration files.</p></div>
      <div><p><strong>Are all JSON types supported?</strong></p><p>Yes, all JSON types (objects, arrays, strings, numbers, booleans, null) are converted to YAML.</p></div>
      <div><p><strong>What about special characters?</strong></p><p>Strings with special characters are automatically quoted in the YAML output.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/yaml-to-json">YAML to JSON</a> - convert YAML to JSON.</li>
      <li><a className="underline" href="/tools/json-formatter">JSON Formatter</a> - format JSON.</li>
      <li><a className="underline" href="/tools/json-validator">JSON Validator</a> - validate JSON.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
