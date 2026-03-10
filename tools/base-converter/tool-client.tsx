"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function BaseConverter(){
  const LS_KEY = 'toolhub:base-converter:v1'
  const [value, setValue] = useState('ff')
  const [fromBase, setFromBase] = useState('16')
  const [toBase, setToBase] = useState('10')
  const [uppercase, setUppercase] = useState(false)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setValue(v.value ?? value); setFromBase(v.fromBase ?? fromBase); setToBase(v.toBase ?? toBase); setUppercase(!!v.uppercase) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ value, fromBase, toBase, uppercase })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[value,fromBase,toBase,uppercase])
  const out = useMemo(()=>{
    const f = parseInt(fromBase, 10), t = parseInt(toBase, 10)
    if(!(f>=2&&f<=36&&t>=2&&t<=36)) return null
    try {
      const n = parseInt(value, f)
      if (isNaN(n)) return null
      const s = n.toString(t)
      return uppercase ? s.toUpperCase() : s
    } catch { return null }
  },[value,fromBase,toBase])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={async()=>{ if(out) try{ await navigator.clipboard.writeText(out) } catch{} }} disabled={!out}>Copy Output</Button><Button variant="outline" onClick={()=>{ setValue('ff'); setFromBase('16'); setToBase('10') }}>Sample</Button><Button variant="outline" onClick={()=>{ setValue(''); }}>Clear</Button></div>
      <div className="grid grid-cols-3 gap-2">
        <Input value={value} onChange={e=>setValue(e.target.value)} aria-label="Value" placeholder="value" />
        <Input value={fromBase} onChange={e=>setFromBase(e.target.value)} aria-label="From base" placeholder="from base" />
        <Input value={toBase} onChange={e=>setToBase(e.target.value)} aria-label="To base" placeholder="to base" />
      </div>
      <label className="flex items-center gap-2 text-sm"><Checkbox checked={uppercase} onChange={e=>setUppercase(e.currentTarget.checked)} />Uppercase digits</label>
      <Card><CardContent className="pt-4 font-mono text-sm">{out ?? <span className="text-gray-600">Invalid input</span>}</CardContent></Card>
    </div>
  )
}
