"use client"
import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function randHex(pastel: boolean) {
  const rand = () => Math.floor((pastel ? 128 + Math.random()*127 : Math.random()*256))
  const r = rand(), g = rand(), b = rand()
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`
}

export function RandomColor() {
  const LS_KEY = 'toolhub:random-color:v1'
  const [pastel, setPastel] = useState(false)
  const [hex, setHex] = useState(randHex(pastel))
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setPastel(!!v.pastel); setHex(v.hex || randHex(!!v.pastel)) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ hex, pastel })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[hex,pastel])
  const next = () => setHex(randHex(pastel))
  const onCopy = async () => { try { await navigator.clipboard.writeText(hex) } catch {} }
  const onClear = () => setHex('')
  const onSample = () => setHex('#3ea7f2')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!hex}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button><Button variant="outline" onClick={next}>Generate</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex items-center gap-2 text-sm"><Checkbox checked={pastel} onChange={e=>setPastel(e.currentTarget.checked)} />Pastel colors</label>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <span className="inline-block w-16 h-16 rounded border" style={{backgroundColor: hex||'#ffffff'}} />
            <span className="font-mono text-lg">{hex || <span className="text-gray-600 text-sm">No color</span>}</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
