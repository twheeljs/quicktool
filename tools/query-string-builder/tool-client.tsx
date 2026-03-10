"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type Row = { key: string; value: string }

export function QueryStringBuilder() {
  const LS_KEY = 'toolhub:query-string-builder:v1'
  const [rows, setRows] = useState<Row[]>([{ key: 'a', value: '1' }])
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); if(Array.isArray(v.rows)) setRows(v.rows) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ rows })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current)} },[rows])
  const qs = useMemo(() => {
    const p = new URLSearchParams()
    rows.forEach(r => { if (r.key) p.append(r.key, r.value) })
    return p.toString()
  }, [rows])
  const add = () => setRows(r => [...r, { key: '', value: '' }])
  const clear = () => setRows([{ key: '', value: '' }])
  const sample = () => setRows([{ key: 'utm_source', value: 'quicktool' }, { key: 'tag', value: 'a' }, { key: 'tag', value: 'b' }])
  const copy = async () => { try { await navigator.clipboard.writeText(qs ? `?${qs}` : '') } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={copy} disabled={!qs}>Copy Output</Button>
        <Button variant="outline" onClick={clear}>Clear</Button>
        <Button variant="outline" onClick={sample}>Sample</Button>
        <Button variant="outline" onClick={add}>Add Row</Button>
      </div>
      <div className="space-y-2">
        {rows.map((r,i)=> (
          <div className="grid grid-cols-2 gap-2" key={i}>
            <Input value={r.key} placeholder="key" aria-label={`key-${i}`} onChange={e=>setRows(rs => rs.map((x,j)=> j===i?{...x,key:e.target.value}:x))} />
            <Input value={r.value} placeholder="value" aria-label={`value-${i}`} onChange={e=>setRows(rs => rs.map((x,j)=> j===i?{...x,value:e.target.value}:x))} />
          </div>
        ))}
      </div>
      <Card><CardContent className="pt-4 font-mono text-sm">{qs ? `?${qs}` : ''}</CardContent></Card>
    </div>
  )
}
