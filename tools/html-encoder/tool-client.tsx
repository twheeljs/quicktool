"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:html-encoder:input'

const map: Record<string,string> = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;' }
function encodeHtml(s:string){ return s.replace(/[&<>"']/g, c => map[c]) }

export function HtmlEncoder(){
  const [input, setInput] = useState('<div class="x">Test & "quotes"</div>')
  const save = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, input) }catch{} },300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[input])
  const output = useMemo(()=>encodeHtml(input),[input])
  const copy = async()=>{ try{ await navigator.clipboard.writeText(output) }catch{} }
  const clear = ()=>setInput('')
  const sample = ()=>setInput('<p>"Hello" & world</p>')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[180px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="Text input" />
        <Card><CardContent className="min-h-[180px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
      </div>
    </div>
  )
}

