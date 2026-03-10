"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function TemperatureConverter(){
  const LS_KEY = 'toolhub:temperature-converter:v1'
  const [value,setValue]=useState('0')
  const [unit,setUnit]=useState<'C'|'F'|'K'>('C')
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setValue(v.value ?? '0'); setUnit(v.unit ?? 'C') } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ value, unit })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[value,unit])
  const data = useMemo(()=>{
    const n = parseFloat(value); if(isNaN(n)) return null
    let c = unit==='C'?n: unit==='F'? (n-32)*5/9 : n-273.15
    const f = c*9/5+32, k = c+273.15
    return { C: c.toFixed(2), F: f.toFixed(2), K: k.toFixed(2) }
  },[value,unit])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={async()=>{ if(data) try{ await navigator.clipboard.writeText(JSON.stringify(data,null,2)) } catch{} }} disabled={!data}>Copy Output</Button><Button variant="outline" onClick={()=>{ setValue('0'); setUnit('C') }}>Sample</Button><Button variant="outline" onClick={()=>{ setValue(''); }}>Clear</Button></div>
      <div className="grid grid-cols-3 gap-2">
        <Input value={value} onChange={e=>setValue(e.target.value)} aria-label="Value" placeholder="Value" />
        <Input value={unit} onChange={e=>setUnit(e.target.value as any)} aria-label="Unit" placeholder="C | F | K" />
      </div>
      <Card><CardContent className="pt-4 text-sm"><pre className="whitespace-pre-wrap">{data?JSON.stringify(data,null,2):'Invalid'}</pre></CardContent></Card>
    </div>
  )
}
