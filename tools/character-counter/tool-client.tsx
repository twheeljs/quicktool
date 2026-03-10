"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

const LS_KEY = 'toolhub:character-counter:input'

export function CharacterCounter(){
  const [input, setInput] = useState('Hello world')
  const save=useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, input) }catch{} },300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[input])
  const stats = useMemo(()=>({ chars: input.length, noSpace: input.replace(/\s+/g,'').length }),[input])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ const t = `Characters: ${stats.chars}\nNo spaces: ${stats.noSpace}`; try{ await navigator.clipboard.writeText(t) } catch{} }}>Copy Output</Button>
        <Button variant="outline" onClick={()=>setInput('')}>Clear</Button>
        <Button variant="outline" onClick={()=>setInput('Hello world')}>Sample</Button>
      </div>
      <Textarea className="min-h-[200px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="Text input" />
      <div className="grid grid-cols-2 gap-2 text-sm"><div><span className="font-medium">Characters:</span> {stats.chars}</div><div><span className="font-medium">No spaces:</span> {stats.noSpace}</div></div>
    </div>
  )
}
