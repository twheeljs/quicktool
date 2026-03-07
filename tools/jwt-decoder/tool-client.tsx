"use client"
import { useMemo, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

function base64UrlDecode(s: string) {
  s = s.replace(/-/g, '+').replace(/_/g, '/')
  const pad = s.length % 4
  if (pad) s = s + '='.repeat(4 - pad)
  try { return decodeURIComponent(escape(atob(s))) } catch { return '' }
}

export function JwtDecoder() {
  const [token, setToken] = useState('')

  const parts = useMemo(() => token.split('.'), [token])
  const header = useMemo(() => {
    if (parts.length < 2) return null
    try { return JSON.stringify(JSON.parse(base64UrlDecode(parts[0])), null, 2) } catch { return null }
  }, [parts])
  const payload = useMemo(() => {
    if (parts.length < 2) return null
    try { return JSON.stringify(JSON.parse(base64UrlDecode(parts[1])), null, 2) } catch { return null }
  }, [parts])

  return (
    <div className="space-y-3">
      <Textarea className="font-mono min-h-[120px]" value={token} onChange={e => setToken(e.target.value)} aria-label="JWT input" placeholder="Paste JWT here…" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card><CardContent className="min-h-[160px]"><div className="text-sm font-semibold mb-2">Header</div><pre className="overflow-auto whitespace-pre-wrap">{header ?? 'Invalid or missing header'}</pre></CardContent></Card>
        <Card><CardContent className="min-h-[160px]"><div className="text-sm font-semibold mb-2">Payload</div><pre className="overflow-auto whitespace-pre-wrap">{payload ?? 'Invalid or missing payload'}</pre></CardContent></Card>
      </div>
    </div>
  )
}

