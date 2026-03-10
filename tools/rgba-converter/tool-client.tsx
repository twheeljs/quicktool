"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function toHexByte(n:number){return Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')}
function parseRgba(s:string){
  const m1 = s.match(/^\s*rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d*\.?\d+)\s*\)\s*$/i)
  if(!m1) return null; return { r:+m1[1], g:+m1[2], b:+m1[3], a: Math.max(0, Math.min(1, +m1[4])) }
}
function parseHexA(hex:string){ let h=hex.trim().replace(/^#/, ''); if(h.length===3) h=h.split('').map(c=>c+c).join('')+"ff"; if(h.length===6) h=h+"ff"; if(h.length!==8) return null; const n=parseInt(h,16); return { r:(n>>24)&255, g:(n>>16)&255, b:(n>>8)&255, a: (n&255)/255 } }

export function RgbaConverter(){
  const LS_KEY = 'toolhub:rgba-converter:v1'
  const [input, setInput] = useState('rgba(51, 102, 255, 0.5)')
  const [roundAlpha, setRoundAlpha] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setInput(v.input ?? input); setRoundAlpha(v.roundAlpha ?? true) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ input, roundAlpha })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[input, roundAlpha])
  const out = useMemo(()=>{
    const r = parseRgba(input); if(r){ const hex = `#${toHexByte(r.r)}${toHexByte(r.g)}${toHexByte(r.b)}${toHexByte(r.a*255)}`; return { hex } }
    const h = parseHexA(input); if(h){ const a = roundAlpha ? h.a.toFixed(2) : String(h.a); return { rgba: `rgba(${h.r}, ${h.g}, ${h.b}, ${a})` } }
    return null
  },[input, roundAlpha])
  const onCopy = async () => { if(out) try{ await navigator.clipboard.writeText(('hex' in out ? out.hex : out.rgba) || '') } catch{} }
  const onClear = () => setInput('')
  const onSample = () => setInput('rgba(51, 102, 255, 0.5)')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!out}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input value={input} onChange={e=>setInput(e.target.value)} aria-label="RGBA or HEXA" placeholder="rgba(r,g,b,a) or #RRGGBBAA" />
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={roundAlpha} onChange={e=>setRoundAlpha(e.currentTarget.checked)} />Round alpha to 2 decimals</label>
        </div>
        <Card><CardContent className="pt-4 text-sm">{!out ? <span className="text-gray-600">Invalid input</span> : ('hex' in out ? out.hex : out.rgba)}</CardContent></Card>
      </div>
    </div>
  )
}
