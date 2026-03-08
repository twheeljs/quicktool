"use client"
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function generate(len: number, chars: string) {
  const arr = new Uint8Array(len)
  crypto.getRandomValues(arr)
  const out = Array.from(arr, b => chars[b % chars.length]).join('')
  return out
}

export function RandomStringGenerator() {
  const [length, setLength] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useDigits, setUseDigits] = useState(true)
  const [useSymbols, setUseSymbols] = useState(false)
  const [value, setValue] = useState('')

  const charset = useMemo(() => {
    let s = ''
    if (useUpper) s += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (useLower) s += 'abcdefghijklmnopqrstuvwxyz'
    if (useDigits) s += '0123456789'
    if (useSymbols) s += '!@#$%^&*()-_=+[]{};:,.<>?'
    return s || 'abcdefghijklmnopqrstuvwxyz'
  }, [useUpper, useLower, useDigits, useSymbols])

  const regen = () => setValue(generate(length, charset))
  const copy = async () => { try { await navigator.clipboard.writeText(value) } catch {} }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-sm items-end">
        <div className="col-span-2 md:col-span-1">
          <label className="text-sm block">Length</label>
          <Input type="number" min={1} max={512} value={length} onChange={e => setLength(Math.max(1, Math.min(512, Number(e.target.value)||0)))} />
        </div>
        <label className="flex items-center gap-2"><Checkbox checked={useUpper} onChange={e => setUseUpper((e.target as HTMLInputElement).checked)} /> Upper</label>
        <label className="flex items-center gap-2"><Checkbox checked={useLower} onChange={e => setUseLower((e.target as HTMLInputElement).checked)} /> Lower</label>
        <label className="flex items-center gap-2"><Checkbox checked={useDigits} onChange={e => setUseDigits((e.target as HTMLInputElement).checked)} /> Digits</label>
        <label className="flex items-center gap-2"><Checkbox checked={useSymbols} onChange={e => setUseSymbols((e.target as HTMLInputElement).checked)} /> Symbols</label>
      </div>
      <div className="flex gap-2 text-sm">
        <Button variant="outline" onClick={regen}>Generate</Button>
        <Button variant="outline" onClick={copy} disabled={!value}>Copy</Button>
      </div>
      <Card><CardContent className="py-3 font-mono break-all">{value}</CardContent></Card>
    </div>
  )
}
