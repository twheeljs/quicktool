import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UAParserTool as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta { return { slug: 'user-agent-parser', name: 'User Agent Parser', description: 'Parse browser and OS from a UA string', category: 'dev', keywords: ['user agent','browser','os','device'] } }

function Description() {
  return (
    <div>
      <p>
        The User Agent Parser extracts basic browser, OS, and device information from a user‑agent string. Paste any UA
        or load your current browser’s UA and inspect the parsed result as JSON.
      </p>
      <p>
        This is handy for debugging server logs, reproducing issues, or understanding how different clients identify
        themselves.
      </p>

      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Detects common browsers (Chrome, Firefox, Safari, Edge)</li>
        <li>Detects OS signatures (Windows, macOS, iOS, Android)</li>
        <li>Classifies device type (Desktop vs Mobile)</li>
        <li>Copy parsed JSON output</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Inspecting logs to classify clients</li>
        <li>Reproducing browser‑specific issues</li>
        <li>Verifying UA spoofing behaviors</li>
      </ul>

      <p className="mt-4"><strong>Privacy &amp; security:</strong> runs locally in your browser; no UA data is uploaded.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a UA string or use “Sample” to load a demo value.</li>
        <li>Enable “Autofill with current UA” to load your browser’s string.</li>
        <li>Review parsed fields: browser, version, OS, and device.</li>
        <li>Click “Copy Output” to copy the parsed JSON.</li>
      </ol>

      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>UA formats vary; detection uses best‑effort patterns.</li>
        <li>For strict parsing, prefer dedicated libraries server‑side.</li>
      </ul>

      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Unknown browser</strong> → It may be a niche UA; result falls back to nulls.</li>
        <li><strong>Wrong device classification</strong> → Mobile desktop modes can spoof desktop UAs.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Chrome on macOS</h3>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Browser: Chrome, OS: macOS, Device: Desktop.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Mobile Safari on iPhone</h3>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto">{`Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Browser: Safari, OS: iOS, Device: Mobile.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is this local and safe?</strong></p><p>Yes. Parsing runs in your browser; nothing is sent anywhere.</p></div>
      <div><p><strong>Why is the browser “unknown”?</strong></p><p>Some UAs don’t match common patterns. The tool falls back gracefully.</p></div>
      <div><p><strong>Can I parse server logs?</strong></p><p>Yes—paste the UA string from a log line and copy the JSON.</p></div>
      <div><p><strong>How accurate is device detection?</strong></p><p>It’s heuristic and distinguishes desktop vs mobile for typical UAs.</p></div>
      <div><p><strong>What about rendering engines?</strong></p><p>The tool surfaces a basic engine guess when possible.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/http-header-parser">HTTP Header Parser</a> — parse captured request headers.</li>
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> — inspect links captured with UAs.</li>
      <li><a className="underline" href="/tools/query-string-parser">Query String Parser</a> — analyze query params in logs.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />
export { Description, HowTo, Example, FAQ, Related }
