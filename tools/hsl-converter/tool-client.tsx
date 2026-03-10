"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function hslToRgb(h:number,s:number,l:number){
  s/=100; l/=100; const c=(1-Math.abs(2*l-1))*s; const x=c*(1-Math.abs(((h/60)%2)-1)); const m=l-c/2; let r=0,g=0,b=0
  if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
  return { r: Math.round((r+m)*255), g: Math.round((g+m)*255), b: Math.round((b+m)*255) }
}

export function HslConverter(){
  const LS_KEY = 'toolhub:hsl-converter:v1'
  const [h,setH]=useState('220'); const [s,setS]=useState('60'); const [l,setL]=useState('50')
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setH(v.h ?? '220'); setS(v.s ?? '60'); setL(v.l ?? '50') } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ h,s,l })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[h,s,l])
  const rgb = useMemo(()=>{ const H=+h, S=+s, L=+l; if([H,S,L].some(n=>isNaN(n))) return null; return hslToRgb(H,S,L)},[h,s,l])
  const onCopy = async () => { if(rgb) try{ await navigator.clipboard.writeText(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`) } catch{} }
  const onClear = () => { setH(''); setS(''); setL('') }
  const onSample = () => { setH('220'); setS('60'); setL('50') }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!rgb}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-3 gap-2">
        <Input value={h} onChange={e=>setH(e.target.value)} aria-label="Hue" placeholder="Hue 0-360" />
        <Input value={s} onChange={e=>setS(e.target.value)} aria-label="Saturation" placeholder="Sat 0-100" />
        <Input value={l} onChange={e=>setL(e.target.value)} aria-label="Lightness" placeholder="Light 0-100" />
      </div>
      <Card><CardContent className="pt-4 text-sm">{!rgb ? 'Invalid HSL' : (
        <div className="flex items-center gap-3"><span className="inline-block w-10 h-10 rounded border" style={{background:`rgb(${rgb.r} ${rgb.g} ${rgb.b})`}} /><span>rgb({rgb.r}, {rgb.g}, {rgb.b})</span></div>
      )}</CardContent></Card>
    </div>
  )
}
