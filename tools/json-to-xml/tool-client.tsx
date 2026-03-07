"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-to-xml:input'

function toXml(obj: any, nodeName?: string): string {
  if (obj === null || obj === undefined) return nodeName ? `<${nodeName}/>` : ''
  if (typeof obj !== 'object') return nodeName ? `<${nodeName}>${String(obj)}</${nodeName}>` : String(obj)
  if (Array.isArray(obj)) return obj.map(item => toXml(item, nodeName || 'item')).join('')
  const children = Object.entries(obj).map(([k,v]) => toXml(v, k)).join('')
  return nodeName ? `<${nodeName}>${children}</${nodeName}>` : children
}

export function JsonToXml(){
  const [input, setInput] = useState('{"a":1,"b":[2,3]}')
  const [error, setError] = useState<string|null>(null)
  const saveTimer = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{if(saveTimer.current)window.clearTimeout(saveTimer.current); saveTimer.current=window.setTimeout(()=>{ try{localStorage.setItem(LS_KEY, input)}catch{} },300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) }},[input])
  const output = useMemo(()=>{ try{ setError(null); const data=JSON.parse(input); return toXml(data, 'root') } catch(e:any){ setError('Invalid JSON'); return '' } },[input])
  const copy = async()=>{ try{ await navigator.clipboard.writeText(output) }catch{} }
  const sample = ()=>setInput('{"person":{"name":"Ada","skills":["math","programming"]}}')
  const clear = ()=>setInput('')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[220px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="JSON input" />
        <Card><CardContent className="min-h-[220px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
      </div>
    </div>
  )
}

