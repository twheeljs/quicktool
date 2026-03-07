"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:xml-to-json:input'

function parseXml(xml: string): any {
  // very naive XML to JSON for simple content
  const tag = xml.match(/^\s*<([\w-]+)>([\s\S]*)<\/\1>\s*$/)
  if (tag) {
    const name = tag[1]
    const inner = tag[2].trim()
    if (/^<([\w-]+)>/.test(inner)) {
      return { [name]: parseXml(inner) }
    }
    return { [name]: inner }
  }
  return { root: xml.trim() }
}

export function XmlToJson(){
  const [input, setInput] = useState('<a>1</a>')
  const saveTimer = useRef<number|null>(null)
  useEffect(()=>{try{const v=localStorage.getItem(LS_KEY); if(v) setInput(v)}catch{}},[])
  useEffect(()=>{if(saveTimer.current)window.clearTimeout(saveTimer.current); saveTimer.current=window.setTimeout(()=>{ try{localStorage.setItem(LS_KEY, input)}catch{} },300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) }},[input])
  const output = useMemo(()=>{ try{ return JSON.stringify(parseXml(input), null, 2) } catch { return '{}' } },[input])
  const copy = async()=>{ try{ await navigator.clipboard.writeText(output) }catch{} }
  const sample = ()=>setInput('<person><name>Ada</name></person>')
  const clear = ()=>setInput('')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={clear}>Clear</Button><Button variant="outline" onClick={sample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[220px]" value={input} onChange={e=>setInput(e.target.value)} aria-label="XML input" />
        <Card><CardContent className="min-h-[220px]"><pre className="overflow-auto whitespace-pre-wrap">{output}</pre></CardContent></Card>
      </div>
    </div>
  )
}

