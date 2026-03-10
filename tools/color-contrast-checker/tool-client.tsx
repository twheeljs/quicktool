"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function hexToRgb(hex: string) {
  let h = hex.trim().replace(/^#/, '')
  if (h.length === 3) h = h.split('').map(c=>c+c).join('')
  const n = parseInt(h, 16)
  if (isNaN(n) || h.length!==6) return null
  return { r: (n>>16)&255, g: (n>>8)&255, b: n&255 }
}
function srgbToLin(c: number) { const s = c/255; return s <= 0.03928 ? s/12.92 : Math.pow((s+0.055)/1.055, 2.4) }
function luminance({r,g,b}:{r:number,g:number,b:number}) { const R = srgbToLin(r), G = srgbToLin(g), B = srgbToLin(b); return 0.2126*R + 0.7152*G + 0.0722*B }
function contrastRatio(fg:{r:number,g:number,b:number}, bg:{r:number,g:number,b:number}) {
  const L1 = luminance(fg), L2 = luminance(bg); const [a,b] = L1>=L2?[L1,L2]:[L2,L1]; return (a+0.05)/(b+0.05)
}

export function ContrastChecker() {
  const LS_KEY = 'toolhub:contrast-checker:v1'
  const [fg, setFg] = useState('#000000')
  const [bg, setBg] = useState('#ffffff')
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setFg(v.fg ?? '#000000'); setBg(v.bg ?? '#ffffff') } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ fg, bg })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[fg,bg])
  const data = useMemo(() => {
    const F = hexToRgb(fg); const B = hexToRgb(bg)
    if (!F || !B) return null
    const ratio = contrastRatio(F,B)
    const aa = ratio >= 4.5 ? 'Pass' : 'Fail'
    const aaLarge = ratio >= 3 ? 'Pass' : 'Fail'
    const aaa = ratio >= 7 ? 'Pass' : 'Fail'
    const aaaLarge = ratio >= 4.5 ? 'Pass' : 'Fail'
    return { ratio: ratio.toFixed(2), AA: aa, AALarge: aaLarge, AAA: aaa, AAALarge: aaaLarge }
  }, [fg,bg])
  const copyText = data ? `Contrast: ${data.ratio}:1; AA: ${data.AA}; AA Large: ${data.AALarge}; AAA: ${data.AAA}; AAA Large: ${data.AAALarge}` : ''
  const onCopy = async () => { if(copyText) try{ await navigator.clipboard.writeText(copyText) } catch{} }
  const onClear = () => { setFg(''); setBg('') }
  const onSample = () => { setFg('#000000'); setBg('#ffffff') }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!data}>Copy Output</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <Input value={fg} onChange={e=>setFg(e.target.value)} aria-label="Foreground color" placeholder="#000000" />
        <Input value={bg} onChange={e=>setBg(e.target.value)} aria-label="Background color" placeholder="#ffffff" />
      </div>
      <Card><CardContent className="pt-4 text-sm">
        {!data ? 'Invalid color(s)' : (
          <div className="space-y-1">
            <div className="flex items-center gap-2"><span className="inline-block w-10 h-10 rounded border" style={{background: fg}} /><span className="inline-block w-10 h-10 rounded border" style={{background: bg}} /></div>
            <div>Contrast: {data.ratio}:1</div>
            <div>WCAG AA: {data.AA} (normal), AA Large: {data.AALarge}</div>
            <div>WCAG AAA: {data.AAA} (normal), AAA Large: {data.AAALarge}</div>
          </div>
        )}
      </CardContent></Card>
    </div>
  )
}
