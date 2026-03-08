"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-to-csv:input'

function toCsv(arr: any[]): string {
  if (!Array.isArray(arr) || arr.length === 0) return ''
  const cols: string[] = Array.from(
    arr.reduce((s, o) => { Object.keys(o||{}).forEach(k => s.add(k)); return s }, new Set<string>())
  )
  const esc = (v: unknown) => {
    const s = v==null ? '' : String(v)
    return /[",\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s
  }
  const lines = [cols.join(',')].concat(
    arr.map((o) => {
      const rec = (o ?? {}) as Record<string, unknown>
      return cols.map((c) => esc(rec[c])).join(',')
    })
  )
  return lines.join('\n')
}

export function JsonToCsv(){
  const [input, setInput] = useState('[{"a":1},{"a":2}]')
  const [error, setError] = useState<string|null>(null)
  const saveTimer = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{if(saveTimer.current)window.clearTimeout(saveTimer.current); saveTimer.current=window.setTimeout(()=>{try{localStorage.setItem(LS_KEY,input)}catch{}},300); return ()=>{if(saveTimer.current)window.clearTimeout(saveTimer.current)}},[input])
  const output = useMemo(()=>{ try{ setError(null); const data = JSON.parse(input); if(!Array.isArray(data)) throw new Error('Expected array'); return toCsv(data) } catch(e:any){ setError(e?.message||'Invalid JSON'); return '' } },[input])
  const copy = async()=>{try{await navigator.clipboard.writeText(output)}catch{}}
  const sample = ()=>setInput('[{"name":"A","age":1},{"name":"B","age":2}]')
  const clear = ()=>setInput('')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[220px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="JSON input" />
        <Card><CardContent className="min-h-[220px]">{error? <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{error}</div> : <pre className="overflow-auto whitespace-pre-wrap">{output}</pre>}</CardContent></Card>
      </div>
    </div>
  )
}
