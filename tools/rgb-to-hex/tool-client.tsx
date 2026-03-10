"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function clamp(n: number) { return Math.max(0, Math.min(255, Math.round(n))) }
function toHexByte(n: number) { const v = clamp(n).toString(16).padStart(2, '0'); return v }

function parseRgb(s: string) {
  const m1 = s.match(/^\s*rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)\s*$/i)
  const m2 = s.match(/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*$/)
  if (m1 || m2) {
    const m = (m1||m2) as RegExpMatchArray
    return { r: +m[1], g: +m[2], b: +m[3] }
  }
  return null
}

export function RgbToHex() {
  const LS_KEY = 'toolhub:rgb-to-hex:v1'
  const [text, setText] = useState('rgb(51, 102, 255)')
  const [uppercase, setUppercase] = useState(false)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setText(v.text ?? text); setUppercase(!!v.uppercase) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ text, uppercase })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[text,uppercase])

  const hex = useMemo(() => {
    const v = parseRgb(text)
    if (!v) return null
    const h = `#${toHexByte(v.r)}${toHexByte(v.g)}${toHexByte(v.b)}`
    return uppercase ? h.toUpperCase() : h
  }, [text, uppercase])
  const onCopy = async () => { if(hex) try{ await navigator.clipboard.writeText(hex) } catch{} }
  const onClear = () => setText('')
  const onSample = () => setText('51,102,255')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!hex}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input value={text} onChange={e=>setText(e.target.value)} aria-label="RGB" placeholder="r,g,b or rgb(r,g,b)" />
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={uppercase} onChange={e=>setUppercase(e.currentTarget.checked)} />Uppercase HEX</label>
        </div>
        <Card><CardContent className="pt-4 text-sm">{hex ?? <span className="text-gray-600">Invalid RGB</span>}</CardContent></Card>
      </div>
    </div>
  )
}
