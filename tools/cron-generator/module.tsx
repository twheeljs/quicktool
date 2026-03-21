import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CronGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return { slug: 'cron-generator', name: 'Cron Generator', description: 'Compose 5‑field cron expressions', category: 'dev', keywords: ['cron','schedule','generator','crontab'] }
}

function Description() {
  return (
    <div>
      <p>
        The Cron Generator builds 5‑field cron expressions for UNIX‑like schedulers. Edit each field, preview the final
        expression, and copy it or a full crontab line with a command.
      </p>
      <p>
        You can also toggle a sixth “seconds” field for systems that support it. Use this to quickly assemble schedules
        like every 5 minutes, nightly at midnight, or weekdays at 9:00.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Editable minute/hour/day/month/weekday fields</li>
        <li>Optional seconds field for 6‑field cron</li>
        <li>Copy bare expression or full crontab line</li>
        <li>Local persistence of fields and options</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Run a job every N minutes using <code>*/N</code></li>
        <li>Nightly maintenance tasks at 00:00</li>
        <li>Weekday schedules without weekends</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> generation runs locally in your browser.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter values for minute, hour, day of month, month, and day of week.</li>
        <li>Use <code>*</code> for “every”, ranges like <code>1-5</code>, lists like <code>1,15</code>, and steps like <code>*/5</code>.</li>
        <li>Enable “Include seconds” if your system expects 6 fields.</li>
        <li>Optionally enter a command to generate a crontab line.</li>
        <li>Copy the expression or full line and paste into your scheduler.</li>
        <li>Use “Sample” to load common schedules for quick starts.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>Day‑of‑week values: 0–6 (Sun–Sat) in most crons.</li>
        <li>Month values: 1–12.</li>
        <li>Prefer steps (<code>*/5</code>) for recurring intervals.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Rejected by cron</strong> → Ensure only valid characters (digits, <code>* , - /</code>).</li>
        <li><strong>Wrong frequency</strong> → Double‑check ranges and steps.</li>
        <li><strong>Seconds unused</strong> → Disable the seconds field for standard 5‑field cron.</li>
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
        <p className="text-sm text-gray-700 dark:text-gray-300">The minute field steps by 5; other fields match every value.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Weekdays at 09:00</h3>
        <pre className="bg-gray-50 p-3 rounded border overflow-auto">{`0 9 * * 1-5`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Runs Monday through Friday at 9 AM.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this local and safe?</strong></p><p>Yes. No network requests are involved.</p></div>
      <div><p><strong>Do you support seconds?</strong></p><p>Enable the seconds option to output a 6‑field expression.</p></div>
      <div><p><strong>Which crons support names like MON?</strong></p><p>Some implementations allow names; this tool keeps values generic for portability.</p></div>
      <div><p><strong>Where do I paste the line?</strong></p><p>Use <code>crontab -e</code> on UNIX‑like systems, or your platform’s scheduler.</p></div>
      <div><p><strong>Why was my job skipped?</strong></p><p>Check timezones and that the scheduler service is running.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/cron-parser">Cron Parser</a> — explain what a schedule means.</li>
      <li><a className="underline" href="/tools/timestamp-converter">Timestamp Converter</a> — verify times and zones.</li>
      <li><a className="underline" href="/tools/text-diff">Text Diff</a> — compare versions of crontab lines.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
