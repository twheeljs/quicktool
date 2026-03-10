"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

const LS_KEY='toolhub:reverse-text:input'
const reverse = (s:string)=> Array.from(s).reverse().join('')

export function ReverseText(){
  const [input,setInput]=useState('Hello 😀')
  const save=useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, input) }catch{} },300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[input])
  const output=useMemo(()=>reverse(input),[input])
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ try{ await navigator.clipboard.writeText(output) } catch{} }}>Copy Output</Button>
        <Button variant="outline" onClick={()=>setInput('')}>Clear</Button>
        <Button variant="outline" onClick={()=>setInput('Hello 😀')}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[200px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="Text input" />
        <Textarea className="min-h-[200px] font-mono" value={output} readOnly aria-label="Reversed output" />
      </div>
    </div>
  )
}
