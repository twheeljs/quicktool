"use client"
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function secureRandomIndices(len: number, mod: number) {
  const out: number[] = []
  const buf = new Uint8Array(len)
  crypto.getRandomValues(buf)
  for (let i = 0; i < len; i++) out.push(buf[i] % mod)
  return out
}

function pickOne(chars: string) {
  const [idx] = secureRandomIndices(1, chars.length)
  return chars[idx]
}

function buildPassword(length: number, charset: string, mustSets: string[]) {
  if (!charset) return ''
  // Ensure at least one char from each selected set if possible
  const base: string[] = []
  const ensure = Math.min(mustSets.length, length)
  for (let i = 0; i < ensure; i++) base.push(pickOne(mustSets[i]))
  const remain = length - base.length
  const indices = secureRandomIndices(remain, charset.length)
  for (const idx of indices) base.push(charset[idx])
  // Shuffle result
  for (let i = base.length - 1; i > 0; i--) {
    const [r] = secureRandomIndices(1, i + 1)
    const j = r
    const tmp = base[i]; base[i] = base[j]; base[j] = tmp
  }
  return base.join('')
}

export function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useDigits, setUseDigits] = useState(true)
  const [useSymbols, setUseSymbols] = useState(true)
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(true)
  const [requireAll, setRequireAll] = useState(true)
  const [value, setValue] = useState('')

  const sets = useMemo(() => {
    const ambiguous = /[O0Il1]/g
    const sets: string[] = []
    if (useUpper) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    if (useLower) sets.push('abcdefghijklmnopqrstuvwxyz')
    if (useDigits) sets.push('0123456789')
    if (useSymbols) sets.push('!@#$%^&*()-_=+[]{};:,.<>?')
    const clean = sets.map(s => avoidAmbiguous ? s.replace(ambiguous, '') : s)
    return clean
  }, [useUpper, useLower, useDigits, useSymbols, avoidAmbiguous])

  const charset = useMemo(() => sets.join(''), [sets])

  const regen = () => setValue(buildPassword(length, charset, requireAll ? sets.filter(s => s.length > 0) : []))
  const copy = async () => { try { await navigator.clipboard.writeText(value) } catch {} }

  const disabled = sets.every(s => s.length === 0)

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-sm items-end">
        <div className="col-span-2 md:col-span-1">
          <label className="text-sm block">Length</label>
          <Input type="number" min={4} max={256} value={length} onChange={e => setLength(Math.max(4, Math.min(256, Number(e.target.value)||0)))} />
        </div>
        <label className="flex items-center gap-2"><Checkbox checked={useUpper} onChange={e => setUseUpper((e.target as HTMLInputElement).checked)} /> Upper</label>
        <label className="flex items-center gap-2"><Checkbox checked={useLower} onChange={e => setUseLower((e.target as HTMLInputElement).checked)} /> Lower</label>
        <label className="flex items-center gap-2"><Checkbox checked={useDigits} onChange={e => setUseDigits((e.target as HTMLInputElement).checked)} /> Digits</label>
        <label className="flex items-center gap-2"><Checkbox checked={useSymbols} onChange={e => setUseSymbols((e.target as HTMLInputElement).checked)} /> Symbols</label>
        <label className="flex items-center gap-2 md:col-span-2"><Checkbox checked={avoidAmbiguous} onChange={e => setAvoidAmbiguous((e.target as HTMLInputElement).checked)} /> Avoid ambiguous (O/0, l/1/I)</label>
        <label className="flex items-center gap-2 md:col-span-2"><Checkbox checked={requireAll} onChange={e => setRequireAll((e.target as HTMLInputElement).checked)} /> Require all selected types</label>
      </div>
      <div className="flex gap-2 text-sm">
        <Button variant="outline" onClick={regen} disabled={disabled}>Generate</Button>
        <Button variant="outline" onClick={copy} disabled={!value}>Copy</Button>
      </div>
      <Card><CardContent className="py-3 font-mono break-all">{value}</CardContent></Card>
    </div>
  )
}

