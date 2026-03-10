"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type Opts = {
  start: boolean
  end: boolean
  digits: boolean
  letters: boolean
  spaces: boolean
  caseInsensitive: boolean
}

const initial: Opts = { start: true, end: true, digits: true, letters: true, spaces: false, caseInsensitive: false }

export function RegexGenerator() {
  const LS_KEY = 'toolhub:regex-generator:v1'
  const [pattern, setPattern] = useState('')
  const [opts, setOpts] = useState<Opts>(initial)
  const saveTimer = useRef<number | null>(null)

  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setPattern(v.pattern ?? ''); setOpts({ ...initial, ...(v.opts || {}) }) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ pattern, opts })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[pattern, opts])

  const source = useMemo(() => {
    const parts: string[] = []
    if (opts.letters) parts.push('A-Za-z')
    if (opts.digits) parts.push('0-9')
    if (opts.spaces) parts.push('\\s')
    const cls = parts.length ? `[${parts.join('')}]` : '.'
    const body = pattern ? pattern : `${cls}+`
    return `${opts.start ? '^' : ''}${body}${opts.end ? '$' : ''}`
  }, [pattern, opts])

  const flags = useMemo(() => (opts.caseInsensitive ? 'i' : ''), [opts.caseInsensitive])

  const toggle = (k: keyof Opts) => (v: boolean) => setOpts(o => ({ ...o, [k]: v }))

  const onCopy = async () => { try { await navigator.clipboard.writeText(`/${source}/${flags}`) } catch {} }
  const onCopyJs = async () => { try { await navigator.clipboard.writeText(`new RegExp(${JSON.stringify(source)}, ${JSON.stringify(flags)})`) } catch {} }
  const onClear = () => { setPattern(''); setOpts(initial) }
  const onSample = () => setPattern('[A-Za-z0-9_-]{3,16}')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy Output</Button>
        <Button variant="outline" onClick={onCopyJs}>Copy as JS</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-sm">Custom Body (optional)</label>
              <Input placeholder="e.g. [A-Za-z0-9_-]{3,16}" value={pattern} onChange={e => setPattern(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm items-center">
              <div className="flex items-center gap-2"><Checkbox checked={opts.start} onChange={e => toggle('start')(e.currentTarget.checked)} />^ Start anchor</div>
              <div className="flex items-center gap-2"><Checkbox checked={opts.end} onChange={e => toggle('end')(e.currentTarget.checked)} />$ End anchor</div>
              <div className="flex items-center gap-2"><Checkbox checked={opts.letters} onChange={e => toggle('letters')(e.currentTarget.checked)} />Letters</div>
              <div className="flex items-center gap-2"><Checkbox checked={opts.digits} onChange={e => toggle('digits')(e.currentTarget.checked)} />Digits</div>
              <div className="flex items-center gap-2"><Checkbox checked={opts.spaces} onChange={e => toggle('spaces')(e.currentTarget.checked)} />Spaces</div>
              <div className="flex items-center gap-2"><Checkbox checked={opts.caseInsensitive} onChange={e => toggle('caseInsensitive')(e.currentTarget.checked)} />i (case‑insensitive)</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            {!source ? (
              <div className="text-gray-600 text-sm">Select options or add a body to generate a pattern.</div>
            ) : (
              <div className="font-mono text-sm" aria-live="polite">/{source}/{flags}</div>
            )}
            <div className="mt-2 text-xs text-gray-600">Preview class set and anchors update live.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
