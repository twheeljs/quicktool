"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:js-formatter:input'

function formatJs(input: string) {
  let out = ''
  let indent = 0
  let inStr: string | null = null
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    if (inStr) { out += ch; if (ch === inStr && input[i-1] !== '\\') inStr = null; continue }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; out += ch; continue }
    if (ch === '{') { out += '{\n' + '  '.repeat(++indent) }
    else if (ch === '}') { out = out.replace(/[\s\t]*$/, ''); out += '\n' + '  '.repeat(--indent) + '}\n' + '  '.repeat(indent) }
    else if (ch === ';') { out += ';\n' + '  '.repeat(indent) }
    else if (ch === ')') { out += ')'; if (input[i+1] === '{') { /* brace follows */ } }
    else if (/\s/.test(ch)) { const prev = out[out.length-1]; if (prev && !/\s/.test(prev)) out += ' ' }
    else { out += ch }
  }
  return out.trim()
}

export function JsFormatter() {
  const [input, setInput] = useState('function x(a){if(a){return 1;}else{return 2;}}')
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => { if (saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300); return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) } }, [input])
  const output = useMemo(() => formatJs(input), [input])
  const copy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[220px] font-mono" value={input} onChange={e => setInput(e.target.value)} aria-label="JS input" />
        <Textarea className="min-h-[220px] font-mono" value={output} readOnly aria-label="JS formatted" />
      </div>
    </div>
  )
}

