"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

const units = ['B','KB','MB','GB','TB'] as const

export function BytesConverter(){
  const LS_KEY = 'toolhub:bytes-converter:v1'
  const [value, setValue] = useState('1024')
  const [unit, setUnit] = useState<'B'|'KB'|'MB'|'GB'|'TB'>('KB')
  const [use1024, setUse1024] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setValue(v.value ?? '1024'); setUnit(v.unit ?? 'KB'); setUse1024(v.use1024 ?? true) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ value, unit, use1024 })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[value,unit,use1024])
  const data = useMemo(()=>{
    const n = parseFloat(value)
    const idx = units.indexOf(unit)
    if(isNaN(n)||idx<0) return null
    const base = use1024 ? 1024 : 1000
    const bytes = n * Math.pow(base, idx)
    const out: Record<string, string> = {}
    units.forEach((u,i)=> out[u] = (bytes/Math.pow(base,i)).toFixed(2))
    return out
  },[value,unit,use1024])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={async()=>{ if(data) try{ await navigator.clipboard.writeText(JSON.stringify(data,null,2)) } catch{} }} disabled={!data}>Copy Output</Button><Button variant="outline" onClick={()=>{ setValue('1024'); setUnit('KB') }}>Sample</Button><Button variant="outline" onClick={()=>{ setValue(''); }}>Clear</Button></div>
      <div className="grid grid-cols-3 gap-2">
        <Input value={value} onChange={e=>setValue(e.target.value)} aria-label="Value" placeholder="Value" />
        <Input value={unit} onChange={e=>setUnit(e.target.value as any)} aria-label="Unit" placeholder="B | KB | MB | GB | TB" />
      </div>
      <label className="flex items-center gap-2 text-sm"><Checkbox checked={use1024} onChange={e=>setUse1024(e.currentTarget.checked)} />Use 1024 (IEC). Off = 1000 (SI)</label>
      <Card><CardContent className="pt-4 text-sm"><pre className="whitespace-pre-wrap">{data?JSON.stringify(data,null,2):'Invalid'}</pre></CardContent></Card>
    </div>
  )
}
