"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:html-decoder:input'

function decodeHtml(s:string){
  const e = document.createElement('textarea')
  e.innerHTML = s
  return e.value
}

export function HtmlDecoder(){
  const [input, setInput] = useState('&lt;div&gt;A &amp; B &quot;C&quot;&lt;/div&gt;')
  const save = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, input) }catch{} },300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[input])
  const output = useMemo(()=>decodeHtml(input),[input])
  const copy = async()=>{ try{ await navigator.clipboard.writeText(output) }catch{} }
  const clear = ()=>setInput('')
  const sample = ()=>setInput('&amp;lt;escaped&amp;gt;')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[180px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="Encoded input" />
        <Card><CardContent className="min-h-[180px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
      </div>
    </div>
  )
}

