"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function CronGenerator() {
  const LS_KEY = 'toolhub:cron-generator:v1'
  const [sec, setSec] = useState('')
  const [min, setMin] = useState('*')
  const [hour, setHour] = useState('*')
  const [dom, setDom] = useState('*')
  const [mon, setMon] = useState('*')
  const [dow, setDow] = useState('*')
  const [includeSeconds, setIncludeSeconds] = useState(false)
  const [command, setCommand] = useState('')
  const saveTimer = useRef<number | null>(null)

  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setSec(v.sec ?? ''); setMin(v.min ?? '*'); setHour(v.hour ?? '*'); setDom(v.dom ?? '*'); setMon(v.mon ?? '*'); setDow(v.dow ?? '*'); setIncludeSeconds(!!v.includeSeconds); setCommand(v.command ?? '') } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ sec, min, hour, dom, mon, dow, includeSeconds, command })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[sec,min,hour,dom,mon,dow,includeSeconds,command])

  const expr = useMemo(() => {
    const parts = includeSeconds ? [sec||'0', min||'*', hour||'*', dom||'*', mon||'*', dow||'*'] : [min||'*', hour||'*', dom||'*', mon||'*', dow||'*']
    return parts.join(' ')
  }, [sec,min,hour,dom,mon,dow,includeSeconds])
  const onCopy = async () => { try { await navigator.clipboard.writeText(expr) } catch {} }
  const onCopyLine = async () => { try { await navigator.clipboard.writeText(command ? `${expr} ${command}` : expr) } catch {} }
  const onClear = () => { setSec(''); setMin('*'); setHour('*'); setDom('*'); setMon('*'); setDow('*'); setIncludeSeconds(false); setCommand('') }
  const onSample = () => { setMin('*/5'); setHour('*'); setDom('*'); setMon('*'); setDow('*'); setIncludeSeconds(false); setCommand('echo "hello"') }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!expr.trim()}>Copy Output</Button>
        <Button variant="outline" onClick={onCopyLine} disabled={!expr.trim()}>Copy Crontab Line</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>
      <div className={`grid gap-2 ${includeSeconds ? 'md:grid-cols-6 grid-cols-1' : 'md:grid-cols-5 grid-cols-1'}`}>
        {includeSeconds && <Input value={sec} onChange={e=>setSec(e.target.value)} placeholder="Second (0)" aria-label="Second" />}
        <Input value={min} onChange={e=>setMin(e.target.value)} placeholder="Minute (*)" aria-label="Minute" />
        <Input value={hour} onChange={e=>setHour(e.target.value)} placeholder="Hour (*)" aria-label="Hour" />
        <Input value={dom} onChange={e=>setDom(e.target.value)} placeholder="Day of month (*)" aria-label="Day of month" />
        <Input value={mon} onChange={e=>setMon(e.target.value)} placeholder="Month (*)" aria-label="Month" />
        <Input value={dow} onChange={e=>setDow(e.target.value)} placeholder="Day of week (*)" aria-label="Day of week" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm items-center">
        <label className="flex items-center gap-2"><Checkbox checked={includeSeconds} onChange={e=>setIncludeSeconds(e.currentTarget.checked)} />Include seconds field</label>
        <Input value={command} onChange={e=>setCommand(e.target.value)} placeholder="Command (optional)" aria-label="Command" />
      </div>
      <Card><CardContent className="pt-4 font-mono">{expr || <span className="text-gray-600">Fill fields to generate an expression</span>}</CardContent></Card>
      <div className="text-xs text-gray-600">Use ranges (e.g., 1-5), lists (1,15), or steps (*/5). Format: min hour day-of-month month day-of-week.</div>
    </div>
  )
}
