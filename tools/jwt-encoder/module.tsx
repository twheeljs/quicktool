import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JwtEncoder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'jwt-encoder',
    name: 'JWT Encoder',
    description: 'Create signed HS256 JWTs from JSON',
    category: 'dev',
    keywords: ['jwt', 'encode', 'hs256']
  }
}

export const Tool: ToolModule['Tool'] = JwtEncoder
function JwtEncoder() { return <ToolClient /> }

function Description() { return (
  <div>
    <p>Build and sign JSON Web Tokens (JWT) using HS256 entirely in the browser. Enter header/payload JSON and a secret to produce a compact token.</p>
  </div>
) }

function HowTo() { return (
  <div><ol className="list-decimal pl-5"><li>Provide payload JSON.</li><li>Set a secret for HS256 signing.</li><li>Generate and copy the token.</li></ol></div>
) }

function Example() { return (
  <div>
    <h3 className="text-base font-semibold">Example</h3>
    <p>Payload <code>{'{"sub":"123"}'}</code> + secret <code>abc</code> → <code>eyJ…</code></p>
  </div>
) }

function FAQ() { return (
  <div className="space-y-3">
    <div><p><strong>Algorithms?</strong></p><p>This tool uses HS256 (HMAC‑SHA256). Other algs are not supported.</p></div>
    <div><p><strong>Security?</strong></p><p>Signing happens locally via Web Crypto; secrets are not sent anywhere.</p></div>
  </div>
) }

function Related() { return (
  <ul className="list-disc pl-5 text-sm">
    <li><a className="underline" href="/tools/jwt-decoder">JWT Decoder</a> — inspect header/payload.</li>
    <li><a className="underline" href="/tools/random-string-generator">Random String</a> — generate secrets.</li>
  </ul>
) }

export { Description, HowTo, Example, FAQ, Related }

