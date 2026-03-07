import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JwtDecoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    description: 'Decode JWT header and payload (no verification)',
    category: 'dev',
    keywords: ['jwt', 'token', 'decode']
  }
}

export const Tool: ToolModule['Tool'] = JwtDecoder
function JwtDecoder() { return <ToolClient /> }

function Description() {
  return (
    <div>
      <p>Paste a JSON Web Token (JWT) to decode its header and payload without verifying the signature. Useful for inspecting claims quickly.</p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Base64URL decoding of header and payload</li>
        <li>Pretty‑printed JSON panels</li>
        <li>Local, offline decoding</li>
      </ul>
      <p className="mt-2"><strong>Security note:</strong> This tool does <em>not</em> validate signatures. Never trust decoded content without verification.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste a JWT (three dot‑separated parts) into the input.</li>
        <li>Read the decoded header and payload JSON panels.</li>
        <li>Validate the token in your backend or with trusted libraries.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold">Example</h3>
      <p>Header output shows algorithm and type; payload shows claims like <code>sub</code>, <code>exp</code>, <code>iat</code>.</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Does this verify tokens?</strong></p><p>No. It only decodes. Always verify signatures server‑side.</p></div>
      <div><p><strong>Why is payload empty?</strong></p><p>Token may be malformed or not using standard Base64URL encoding.</p></div>
      <div><p><strong>Encrypted JWTs?</strong></p><p>JWE is not supported; this tool targets JWS‑style compact tokens.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/json-formatter">JSON Formatter</a> — inspect decoded structures.</li>
      <li><a className="underline" href="/tools/regex-tester">Regex Tester</a> — validate token shape in logs.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
