"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:csv-to-json:input'

function parseCsv(csv: string): any[] {
  const lines = csv.replace(/\r/g,'').trim().split(/\n/)
  if (!lines.length) return []
  const headers = lines[0].split(',').map(h => h.trim())
  const rows = lines.slice(1).map(l => l.split(',').map(v => v.replace(/^\"|\"$/g,'').trim()))
  return rows.map(r => Object.fromEntries(headers.map((h,i)=>[h, r[i] ?? ''])))
}

export function CsvToJson(){
  const [input, setInput] = useState('a,b\n1,2\n3,4')
  const saveTimer = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{if(saveTimer.current)window.clearTimeout(saveTimer.current); saveTimer.current=window.setTimeout(()=>{ try{localStorage.setItem(LS_KEY, input)}catch{} },300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) }},[input])
  const output = useMemo(()=>{ try{ return JSON.stringify(parseCsv(input), null, 2) } catch { return '[]' } },[input])
  const copy = async()=>{ try{ await navigator.clipboard.writeText(output) }catch{} }
  const sample = ()=>setInput('name,age\nAlice,30\nBob,25')
  const clear = ()=>setInput('')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[220px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="CSV input" />
        <Card><CardContent className="min-h-[220px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
      </div>
    </div>
  )
}

