import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CronParser as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'cron-parser', name: 'Cron Parser', description: 'Explain 5‑field cron expressions', category: 'dev', keywords: ['cron','parse','schedule','crontab'] } }

function Description() {
  return (
    <div>
      <p>
        The Cron Parser explains 5‑field cron expressions in plain English. Paste a schedule and see each field broken
        down into ranges, lists, or step intervals.
      </p>
      <p>
        It understands wildcards, ranges like <code>1-5</code>, lists like <code>1,15</code>, and steps like <code>*/5</code>.
        Aliases such as <code>@daily</code> are expanded for clarity.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Explains each field with human‑readable phrases</li>
        <li>Supports <code>@daily</code>, <code>@hourly</code> alias expansion</li>
        <li>Local, fast, and safe in‑browser parsing</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Reviewing team crontab entries</li>
        <li>Checking that an interval means what you expect</li>
        <li>Teaching cron syntax to new teammates</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> parsing happens in your browser only.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a cron expression such as <code>*/5 * * * *</code>.</li>
        <li>Use aliases like <code>@daily</code>; the tool expands them to fields.</li>
        <li>Review the explanation for each field.</li>
        <li>Copy the explanation or the split fields as needed.</li>
        <li>Use “Sample” to try common schedules.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>When in doubt, start with <code>* * * * *</code> and add constraints.</li>
        <li>Prefer steps for even intervals (e.g., <code>*/10</code> for every 10 minutes).</li>
        <li>Remember DOW 0 and 7 often both mean Sunday.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>“Enter 5 fields” error</strong> → Ensure you provided exactly five fields.</li>
        <li><strong>Unsupported alias</strong> → Use common ones like <code>@daily</code>, <code>@hourly</code>.</li>
        <li><strong>Weird spacing</strong> → Separate fields by single spaces.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Every 5 minutes</h3>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`*/5 * * * *`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Minute: every 5; others: every value.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: @daily</h3>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`@daily`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Expands to <code>0 0 * * *</code> (midnight every day).</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is parsing local and safe?</strong></p><p>Yes. All logic runs in your browser.</p></div>
      <div><p><strong>Do you support 6 fields?</strong></p><p>The parser focuses on 5 fields. Seconds are not interpreted.</p></div>
      <div><p><strong>Which aliases are supported?</strong></p><p>Common ones like <code>@daily</code> and <code>@hourly</code> expand; unknown ones pass through verbatim.</p></div>
      <div><p><strong>Why do I see an error?</strong></p><p>Provide exactly five space‑separated fields or a supported alias.</p></div>
      <div><p><strong>Does locale matter?</strong></p><p>No. Explanations use numeric values rather than names.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/cron-generator">Cron Generator</a> — create schedules then explain them.</li>
      <li><a className="underline" href="/tools/timestamp-converter">Timestamp Converter</a> — check times and zones.</li>
      <li><a className="underline" href="/tools/text-diff">Text Diff</a> — compare schedule variations.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
