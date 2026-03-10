"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function explain(field: string, name: string) {
  const f = field.trim()
  if (f === '*') return `${name}: every`
  if (/^\*\/(\d+)$/.test(f)) return `${name}: every ${RegExp.$1}`
  if (/^(\d+)-(\d+)$/.test(f)) return `${name}: range ${RegExp.$1}-${RegExp.$2}`
  if (/^(\d+)(,\d+)+$/.test(f)) return `${name}: list ${f}`
  return `${name}: ${f}`
}

export function CronParser() {
  const LS_KEY = 'toolhub:cron-parser:v1'
  const [expr, setExpr] = useState('* * * * *')
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const v = localStorage.getItem(LS_KEY); if(v){ setExpr(JSON.parse(v).expr || '* * * * *') } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ expr })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[expr])

  const expanded = useMemo(()=>{
    const e = expr.trim()
    if(e.startsWith('@')){
      if(e === '@daily') return '0 0 * * *'
      if(e === '@hourly') return '0 * * * *'
    }
    return e
  },[expr])

  const parts = useMemo(() => expanded.split(/\s+/).slice(0,5), [expanded])
  const valid = parts.length === 5
  const items = valid ? [
    explain(parts[0]||'*','Minute'),
    explain(parts[1]||'*','Hour'),
    explain(parts[2]||'*','Day of month'),
    explain(parts[3]||'*','Month'),
    explain(parts[4]||'*','Day of week')
  ] : []

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ try{ await navigator.clipboard.writeText(items.join('\n')) } catch{} }} disabled={!valid}>Copy Output</Button>
        <Button variant="outline" onClick={async()=>{ try{ await navigator.clipboard.writeText(parts.join(' ')) } catch{} }} disabled={!valid}>Copy Fields</Button>
        <Button variant="outline" onClick={()=>setExpr('* * * * *')}>Clear</Button>
        <Button variant="outline" onClick={()=>setExpr('*/5 * * * *')}>Sample</Button>
      </div>
      <Card>
        <CardContent className="pt-4 text-sm space-y-1">
          {!valid && <div className="text-red-600">Enter 5 fields separated by spaces or a supported alias.</div>}
          {valid && items.map((t,i)=>(<div key={i}>{t}</div>))}
        </CardContent>
      </Card>
    </div>
  )
}
