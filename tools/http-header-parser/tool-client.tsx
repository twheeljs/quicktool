"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

type Row = { name: string; value: string }

function parse(headers: string, lowercase: boolean, merge: boolean) {
  const lines = headers.split(/\r?\n/)
  const out: Row[] = []
  for (const line of lines) {
    const m = line.match(/^\s*([^:]+):\s*(.*)\s*$/)
    if (m) out.push({ name: lowercase ? m[1].trim().toLowerCase() : m[1].trim(), value: m[2].trim() })
  }
  if (!merge) return out
  const map: Record<string, string[]> = {}
  out.forEach(({ name, value }) => {
    if (!map[name]) map[name] = []
    map[name].push(value)
  })
  return Object.entries(map).map(([name, vals]) => ({ name, value: vals.join(', ') }))
}

export function HttpHeaderParser() {
  const LS_KEY = 'toolhub:http-header-parser:v1'
  const [input, setInput] = useState('Content-Type: application/json\nCache-Control: no-cache')
  const [lowercase, setLowercase] = useState(true)
  const [merge, setMerge] = useState(true)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setInput(v.input ?? input); setLowercase(!!v.lowercase); setMerge(!!v.merge) } } catch {} }, [])
  useEffect(() => { if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try { localStorage.setItem(LS_KEY, JSON.stringify({ input, lowercase, merge })) } catch {} }, 300); return () => { if(saveTimer.current) window.clearTimeout(saveTimer.current) } }, [input, lowercase, merge])

  const sample = () => setInput('Set-Cookie: a=1\nSet-Cookie: b=2; HttpOnly\nX-Request-Id: abc-123')

  const result = useMemo(() => {
    if (!input.trim()) return [] as Row[]
    return parse(input, lowercase, merge)
  }, [input, lowercase, merge])
  const json = useMemo(() => result.length ? JSON.stringify(result, null, 2) : '', [result])
  const onCopy = async () => { try { await navigator.clipboard.writeText(json) } catch {} }
  const onCopyNames = async () => { try { await navigator.clipboard.writeText(result.map(r=>r.name).join('\n')) } catch {} }
  const onClear = () => setInput('')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!json}>Copy Output</Button>
        <Button variant="outline" onClick={onCopyNames} disabled={!result.length}>Copy Names</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={sample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Textarea className="min-h-[180px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="Raw headers" placeholder="Header: Value" />
          <div className="grid grid-cols-2 gap-2 text-sm">
            <label className="flex items-center gap-2"><Checkbox checked={lowercase} onChange={e=>setLowercase(e.currentTarget.checked)} />Lowercase names</label>
            <label className="flex items-center gap-2"><Checkbox checked={merge} onChange={e=>setMerge(e.currentTarget.checked)} />Merge duplicates</label>
          </div>
        </div>
        <Card>
          <CardContent className="min-h-[180px] pt-4">
            {!input.trim() ? (
              <div className="text-gray-600 text-sm">Paste raw HTTP headers on the left to see parsed output.</div>
            ) : (
              <pre className="whitespace-pre-wrap overflow-auto text-sm" aria-live="polite">{json}</pre>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
