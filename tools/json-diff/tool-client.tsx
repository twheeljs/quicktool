"use client"
import { useMemo, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

function diff(a:any, b:any){
  const result: string[] = []
  function walk(pa:string, va:any, vb:any){
    if (JSON.stringify(va) === JSON.stringify(vb)) return
    if (typeof va === 'object' && va && typeof vb === 'object' && vb){
      const keys = new Set([...Object.keys(va), ...Object.keys(vb)])
      for(const k of keys){ walk(pa?pa+'.'+k:k, (va as any)[k], (vb as any)[k]) }
    } else {
      if (va !== undefined) result.push(`- ${pa}: ${JSON.stringify(va)}`)
      if (vb !== undefined) result.push(`+ ${pa}: ${JSON.stringify(vb)}`)
    }
  }
  walk('', a, b)
  return result.join('\n')
}

export function JsonDiff(){
  const [left, setLeft] = useState('{"a":1}')
  const [right, setRight] = useState('{"a":1,"b":2}')
  const output = useMemo(()=>{ try{ return diff(JSON.parse(left), JSON.parse(right)) } catch { return 'Invalid JSON' } },[left,right])
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[200px]" value={left} onChange={e=>setLeft(e.target.value)} aria-label="Left JSON" />
        <Textarea className="font-mono min-h-[200px]" value={right} onChange={e=>setRight(e.target.value)} aria-label="Right JSON" />
      </div>
      <Card><CardContent className="min-h-[160px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
    </div>
  )
}

