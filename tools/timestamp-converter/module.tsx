import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { TimestampConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    description: 'Convert between UNIX timestamps and human‑readable dates',
    category: 'dev',
    keywords: ['time', 'epoch', 'date']
  }
}

export const Tool: ToolModule['Tool'] = TimestampConverter
function TimestampConverter() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Convert between UNIX timestamps and ISO 8601 strings for quick debugging of time values in logs and APIs.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Epoch seconds ⇄ ISO 8601 conversion</li>
        <li>“Now” shortcut to current time</li>
        <li>Local persistence and accessible inputs</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter an epoch timestamp or ISO date.</li>
        <li>Click “To ISO” or “To UNIX” to convert.</li>
        <li>Use “Now” to populate the current time.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Epoch → ISO:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`1700000000 -> 2023-11-14T22:13:20.000Z`}</pre>
      <p>ISO → Epoch:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`2023-11-14T22:13:20.000Z -> 1700000000`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Milliseconds vs seconds?</strong></p><p>The tool detects 13‑digit values as milliseconds and normalizes accordingly.</p></div>
      <div><p><strong>Timezone?</strong></p><p>ISO strings are UTC by default; your local timezone may display differently.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-formatter">JSON Formatter</a> — format API responses with timestamps.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
