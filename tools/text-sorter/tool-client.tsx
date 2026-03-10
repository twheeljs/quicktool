"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'

const LS_KEY='toolhub:text-sorter:input'

export function TextSorter(){
  const [input,setInput]=useState('b\na\nA')
  const [desc,setDesc]=useState(false)
  const [unique,setUnique]=useState(false)
  const [ci,setCi]=useState(true)
  const save=useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, input) }catch{} },300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[input])
  const output = useMemo(()=>{
    let lines=input.split(/\n/)
    if(unique){ lines=[...new Set(lines)] }
    const cmp = (a:string,b:string)=> (ci?a.toLowerCase():a).localeCompare(ci?b.toLowerCase():b)
    lines.sort(cmp); if(desc) lines.reverse()
    return lines.join('\n')
  },[input,desc,unique,ci])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ try{ await navigator.clipboard.writeText(output) } catch{} }}>Copy Output</Button>
        <Button variant="outline" onClick={()=>setInput('')}>Clear</Button>
        <Button variant="outline" onClick={()=>setInput('b\na\nA')}>Sample</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-1"><Checkbox checked={desc} onChange={e=>setDesc((e.target as HTMLInputElement).checked)} /> Desc</label>
        <label className="flex items-center gap-1"><Checkbox checked={unique} onChange={e=>setUnique((e.target as HTMLInputElement).checked)} /> Unique</label>
        <label className="flex items-center gap-1"><Checkbox checked={ci} onChange={e=>setCi((e.target as HTMLInputElement).checked)} /> Case‑insensitive</label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[200px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="Lines input" />
        <Textarea className="min-h-[200px] font-mono" value={output} readOnly aria-label="Sorted output" />
      </div>
    </div>
  )
}
