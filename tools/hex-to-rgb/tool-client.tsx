"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function hexToRgb(hex: string) {
  let h = hex.trim().replace(/^#/, '')
  if (h.length === 3) h = h.split('').map(c=>c+c).join('')
  const n = parseInt(h, 16)
  if (isNaN(n) || (h.length!==6)) return null
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return { r, g, b }
}

export function HexToRgb() {
  const LS_KEY = 'toolhub:hex-to-rgb:v1'
  const [hex, setHex] = useState('#3366ff')
  const [includeAlpha, setIncludeAlpha] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setHex(v.hex ?? '#3366ff'); setIncludeAlpha(v.includeAlpha ?? true) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ hex, includeAlpha })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[hex, includeAlpha])
  const rgb = useMemo(() => hexToRgb(hex), [hex])
  const out = rgb ? (includeAlpha ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`) : ''
  const onCopy = async () => { if(out) try{ await navigator.clipboard.writeText(out) } catch{} }
  const onClear = () => setHex('')
  const onSample = () => setHex('#3366ff')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!out}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input value={hex} onChange={e=>setHex(e.target.value)} aria-label="Hex color" placeholder="#RRGGBB" />
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={includeAlpha} onChange={e=>setIncludeAlpha(e.currentTarget.checked)} />Include alpha in output</label>
        </div>
        <Card><CardContent className="pt-4 text-sm">
        {!rgb ? 'Invalid hex' : (
          <div className="space-y-1">
            <div className="flex items-center gap-2"><span className="inline-block w-6 h-6 rounded" style={{backgroundColor: `rgb(${rgb.r} ${rgb.g} ${rgb.b})`}} />
              <span>{out}</span></div>
          </div>
        )}
      </CardContent></Card>
      </div>
    </div>
  )
}
