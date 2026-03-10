"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function minify(js: string, opts: { line: boolean; block: boolean; whitespace: boolean }) {
  let out = js
  if (opts.line) out = out.replace(/(^|\n)\s*\/\/.*(?=\n|$)/g, '')
  if (opts.block) out = out.replace(/\/\*[\s\S]*?\*\//g, '')
  if (opts.whitespace) out = out.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ')
  return out.trim()
}

export function JsMinifier() {
  const LS_KEY = 'toolhub:js-minifier:v1'
  const [input, setInput] = useState('// comment\nfunction add(a, b) {\n  return a + b;\n}')
  const [line, setLine] = useState(true)
  const [block, setBlock] = useState(true)
  const [whitespace, setWhitespace] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v=JSON.parse(raw); setInput(v.input ?? input); setLine(v.line ?? true); setBlock(v.block ?? true); setWhitespace(v.whitespace ?? true) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ input, line, block, whitespace })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[input,line,block,whitespace])

  const output = useMemo(() => minify(input, { line, block, whitespace }), [input, line, block, whitespace])
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }
  const onClear = () => setInput('')
  const onSample = () => setInput('// comment\nfunction add(a, b) {\n  /* sum two numbers */\n  return a + b;\n}')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Textarea className="min-h-[180px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="JS input" />
          <div className="grid grid-cols-3 gap-2 text-sm">
            <label className="flex items-center gap-2"><Checkbox checked={line} onChange={e=>setLine(e.currentTarget.checked)} />Strip //</label>
            <label className="flex items-center gap-2"><Checkbox checked={block} onChange={e=>setBlock(e.currentTarget.checked)} />Strip /* */</label>
            <label className="flex items-center gap-2"><Checkbox checked={whitespace} onChange={e=>setWhitespace(e.currentTarget.checked)} />Collapse WS</label>
          </div>
        </div>
        <Card><CardContent className="min-h-[180px]">{!input.trim()? <div className="text-sm text-gray-600">Paste JavaScript to minify.</div> : <pre className="whitespace-pre-wrap overflow-auto text-sm" aria-live="polite">{output}</pre>}</CardContent></Card>
      </div>
      <div className="text-xs text-gray-600">Naïve minification; avoid for production bundles.</div>
    </div>
  )
}
