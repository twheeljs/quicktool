"use client"
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function randInt(min: number, max: number) {
  const span = max - min + 1
  if (span <= 0) return min
  const buf = new Uint32Array(1)
  crypto.getRandomValues(buf)
  return min + (buf[0] % span)
}

export function RandomNumberGenerator() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [count, setCount] = useState(5)
  const [unique, setUnique] = useState(false)
  const [values, setValues] = useState<number[]>([])

  const generate = () => {
    const lo = Math.min(min, max), hi = Math.max(min, max)
    const span = hi - lo + 1
    const n = Math.max(1, Math.min(1000, count))
    const out: number[] = []
    const seen = new Set<number>()
    while (out.length < n && (!unique || seen.size < span)) {
      const x = randInt(lo, hi)
      if (unique) { if (seen.has(x)) continue; seen.add(x) }
      out.push(x)
    }
    setValues(out)
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 items-end text-sm">
        <div><label className="block">Min</label><Input type="number" value={min} onChange={e=>setMin(Number(e.target.value)||0)} /></div>
        <div><label className="block">Max</label><Input type="number" value={max} onChange={e=>setMax(Number(e.target.value)||0)} /></div>
        <div><label className="block">Count</label><Input type="number" min={1} max={1000} value={count} onChange={e=>setCount(Number(e.target.value)||1)} /></div>
        <label className="flex items-center gap-2"><Checkbox checked={unique} onChange={e=>setUnique((e.target as HTMLInputElement).checked)} /> Unique</label>
      </div>
      <div className="flex gap-2 text-sm"><Button variant="outline" onClick={generate}>Generate</Button></div>
      <Card><CardContent className="py-3 font-mono break-all">{values.join(', ')}</CardContent></Card>
    </div>
  )
}

