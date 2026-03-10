"use client"
import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function b64u(data: Uint8Array) {
  const b64 = btoa(String.fromCharCode(...data))
  return b64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

function encodeJson(obj: any) {
  const json = new TextEncoder().encode(JSON.stringify(obj))
  return b64u(json)
}

async function hmacSha256(key: string, msg: string) {
  const enc = new TextEncoder()
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(msg))
  return new Uint8Array(sig)
}

export function JwtEncoder() {
  const [payload, setPayload] = useState('{\n  "sub": "1234567890"\n}')
  const [secret, setSecret] = useState('secret')
  const [token, setToken] = useState('')
  const [error, setError] = useState('')

  const generate = async () => {
    setError('')
    try {
      const header = { alg: 'HS256', typ: 'JWT' }
      const obj = JSON.parse(payload)
      const p1 = encodeJson(header)
      const p2 = encodeJson(obj)
      const data = `${p1}.${p2}`
      const sig = await hmacSha256(secret, data)
      setToken(`${data}.${b64u(sig)}`)
    } catch (e: any) {
      setError(String(e?.message || e))
    }
  }

  const copy = async () => { try { await navigator.clipboard.writeText(token) } catch {} }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-sm block">Payload (JSON)</label>
          <Textarea value={payload} onChange={e=>setPayload(e.target.value)} rows={8} />
        </div>
        <div>
          <label className="text-sm block">Token</label>
          <Card><CardContent className="py-3 font-mono break-all">{token}</CardContent></Card>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end">
        <div className="md:col-span-2"><label className="text-sm block">Secret</label><Input type="text" value={secret} onChange={e=>setSecret(e.target.value)} /></div>
        <div className="flex gap-2"><Button variant="outline" onClick={generate}>Generate</Button><Button variant="outline" onClick={copy} disabled={!token}>Copy</Button></div>
      </div>
      {error ? <div className="text-sm text-red-600">{error}</div> : null}
    </div>
  )
}

