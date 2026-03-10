"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function QueryStringParser() {
  const LS_KEY = 'toolhub:query-string-parser:v1'
  const [text, setText] = useState('a=1&b=2&b=3')
  const [decodeParams, setDecodeParams] = useState(true)
  const [flattenSingles, setFlattenSingles] = useState(true)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setText(v.text ?? text); setDecodeParams(!!v.decodeParams); setFlattenSingles(!!v.flattenSingles) } } catch {} }, [])
  useEffect(() => { if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try { localStorage.setItem(LS_KEY, JSON.stringify({ text, decodeParams, flattenSingles })) } catch {} }, 300); return () => { if(saveTimer.current) window.clearTimeout(saveTimer.current) } }, [text, decodeParams, flattenSingles])

  const sample = () => setText('?utm_source=quicktool&tag=a&tag=b')

  const obj = useMemo(() => {
    if (!text.trim()) return null
    const p = new URLSearchParams(text.startsWith('?') ? text.slice(1) : text)
    const out: Record<string, string | string[]> = {}
    p.forEach((v,k) => {
      const val = decodeParams ? decodeURIComponent(v) : v
      if (flattenSingles) {
        if (out[k] === undefined) out[k] = val
        else if (Array.isArray(out[k])) (out[k] as string[]).push(val)
        else out[k] = [out[k] as string, val]
      } else {
        if (!Array.isArray(out[k])) out[k] = []
        ;(out[k] as string[]).push(val)
      }
    })
    return out
  }, [text, decodeParams, flattenSingles])
  const json = useMemo(() => obj ? JSON.stringify(obj, null, 2) : '', [obj])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ try{ await navigator.clipboard.writeText(json) } catch{} }} disabled={!json}>Copy Output</Button>
        <Button variant="outline" onClick={()=>setText('')} >Clear</Button>
        <Button variant="outline" onClick={sample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input value={text} onChange={e=>setText(e.target.value)} aria-label="Query string" placeholder="a=1&b=2" />
          <div className="grid grid-cols-2 gap-2 text-sm">
            <label className="flex items-center gap-2"><Checkbox checked={decodeParams} onChange={e=>setDecodeParams(e.currentTarget.checked)} />Decode parameters</label>
            <label className="flex items-center gap-2"><Checkbox checked={flattenSingles} onChange={e=>setFlattenSingles(e.currentTarget.checked)} />Flatten single values</label>
          </div>
        </div>
        <Card><CardContent className="pt-4">{!json ? <div className="text-gray-600 text-sm">Enter a query string to parse.</div> : <pre className="text-sm overflow-auto whitespace-pre-wrap" aria-live="polite">{json}</pre>}</CardContent></Card>
      </div>
    </div>
  )
}
