"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function minify(html: string, opts: { removeComments: boolean; collapseWhitespace: boolean }) {
  let out = html
  if (opts.removeComments) out = out.replace(/<!--([\s\S]*?)-->/g, '')
  if (opts.collapseWhitespace) {
    out = out.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><')
  }
  return out.trim()
}

export function HtmlMinifier() {
  const LS_KEY = 'toolhub:html-minifier:v1'
  const [input, setInput] = useState('<div>  Hello <!-- comment --> world </div>')
  const [removeComments, setRemoveComments] = useState(true)
  const [collapseWhitespace, setCollapseWhitespace] = useState(true)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setInput(v.input ?? input); setRemoveComments(v.removeComments ?? true); setCollapseWhitespace(v.collapseWhitespace ?? true) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ input, removeComments, collapseWhitespace })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current)} },[input, removeComments, collapseWhitespace])

  const output = useMemo(() => minify(input, { removeComments, collapseWhitespace }), [input, removeComments, collapseWhitespace])
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }
  const onClear = () => setInput('')
  const onSample = () => setInput('<section>\n  <h1> Title </h1> <!-- remove me -->\n  <p> Hello   world </p>\n</section>')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Textarea className="min-h-[180px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="HTML input" />
          <div className="grid grid-cols-2 gap-2 text-sm">
            <label className="flex items-center gap-2"><Checkbox checked={removeComments} onChange={e=>setRemoveComments(e.currentTarget.checked)} />Remove comments</label>
            <label className="flex items-center gap-2"><Checkbox checked={collapseWhitespace} onChange={e=>setCollapseWhitespace(e.currentTarget.checked)} />Collapse whitespace</label>
          </div>
        </div>
        <Card><CardContent className="min-h-[180px]">{!input.trim()? <div className="text-sm text-gray-600">Paste HTML to minify.</div> : <pre className="whitespace-pre-wrap overflow-auto text-sm" aria-live="polite">{output}</pre>}</CardContent></Card>
      </div>
    </div>
  )
}
