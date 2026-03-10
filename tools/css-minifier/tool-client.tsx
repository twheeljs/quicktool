"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

function minify(css: string, opts: { preserveFirstComment: boolean }) {
  let src = css
  let first: string | null = null
  if (opts.preserveFirstComment) {
    const m = src.match(/\/\*[^*]*\*+([^/*][^*]*\*+)*\//)
    first = m ? m[0] : null
  }
  src = src.replace(/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, '')
  src = src.replace(/\s+/g, ' ').replace(/\s*([{}:;,>+~])\s*/g, '$1').replace(/;}/g, '}').trim()
  if (first) src = `${first}${src}`
  return src
}

export function CssMinifier() {
  const LS_KEY = 'toolhub:css-minifier:v1'
  const [input, setInput] = useState('/* comment */\n.selector { color: red;  padding: 0; }')
  const [preserveFirstComment, setPreserveFirstComment] = useState(false)
  const saveTimer = useRef<number | null>(null)
  useEffect(()=>{ try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setInput(v.input ?? input); setPreserveFirstComment(!!v.preserveFirstComment) } } catch{} },[])
  useEffect(()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(()=>{ try{ localStorage.setItem(LS_KEY, JSON.stringify({ input, preserveFirstComment })) } catch{} }, 300); return ()=>{ if(saveTimer.current) window.clearTimeout(saveTimer.current) } },[input,preserveFirstComment])

  const output = useMemo(() => minify(input, { preserveFirstComment }), [input, preserveFirstComment])
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }
  const onClear = () => setInput('')
  const onSample = () => setInput('/* MIT License */\n.btn {  color : red;   padding: 0; }\n.btn:hover { text-decoration: none; }')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm"><Button variant="outline" onClick={onCopy} disabled={!output}>Copy Output</Button><Button variant="outline" onClick={onClear}>Clear</Button><Button variant="outline" onClick={onSample}>Sample</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Textarea className="min-h-[180px] font-mono" value={input} onChange={e=>setInput(e.target.value)} aria-label="CSS input" />
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={preserveFirstComment} onChange={e=>setPreserveFirstComment(e.currentTarget.checked)} />Preserve first comment</label>
        </div>
        <Card><CardContent className="min-h-[180px]">{!input.trim()? <div className="text-sm text-gray-600">Paste CSS to minify.</div> : <pre className="whitespace-pre-wrap overflow-auto text-sm" aria-live="polite">{output}</pre>}</CardContent></Card>
      </div>
    </div>
  )
}
