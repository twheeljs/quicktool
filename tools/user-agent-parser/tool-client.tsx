"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function parseUA(s: string) {
  const ua = s
  const browserMatch = ua.match(/(Edg|OPR|Chrome|Firefox|Safari)\/([\d.]+)/)
  const osMatch = ua.match(/(Windows NT [\d.]+|Android [\d.]+|iPhone OS [\d_]+|Mac OS X [\d_]+)/)
  const device = /Mobile|iPhone|Android/.test(ua) ? 'Mobile' : 'Desktop'
  const engine = /AppleWebKit|Gecko|Blink/.exec(ua)?.[0] || null
  return {
    browser: browserMatch ? { name: browserMatch[1], version: browserMatch[2] } : null,
    os: osMatch ? osMatch[1].replace(/_/g, '.') : null,
    device,
    engine
  }
}

export function UAParserTool() {
  const LS_KEY = 'toolhub:user-agent-parser:v1'
  const [input, setInput] = useState('')
  const [autofill, setAutofill] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setInput(v.input || ''); setAutofill(v.autofill ?? true) } } catch{} },[])
  useEffect(()=>{ if(autofill && !input){ try{ setInput(navigator.userAgent) } catch{} } },[autofill,input])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ input, autofill })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[input,autofill])
  const info = useMemo(()=> input.trim()? parseUA(input) : null, [input])
  const json = useMemo(()=> info ? JSON.stringify(info, null, 2) : '', [info])
  const onCopy = async () => { try { await navigator.clipboard.writeText(json) } catch {} }
  const onClear = () => setInput('')
  const onSample = () => setInput('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!json}>Copy Output</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Textarea className="min-h-[120px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="User agent" placeholder="Paste a user‑agent string" />
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={autofill} onChange={e=>setAutofill(e.currentTarget.checked)} />Autofill with current UA when empty</label>
        </div>
        <Card><CardContent className="pt-4">{json ? <pre className="text-sm whitespace-pre-wrap" aria-live="polite">{json}</pre> : <div className="text-sm text-gray-600">Enter a user‑agent string to see parsed output.</div>}</CardContent></Card>
      </div>
    </div>
  )
}
