"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:css-formatter:input'

function formatCss(input: string) {
  let out = ''
  let indent = 0
  let inStr: string | null = null
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    if (inStr) {
      out += ch
      if (ch === inStr && input[i-1] !== '\\') inStr = null
      continue
    }
    if (ch === '"' || ch === "'") { inStr = ch; out += ch; continue }
    if (ch === '{') { out += ' {\n' + '  '.repeat(++indent) }
    else if (ch === '}') { out = out.replace(/[\s\t]*$/, ''); out += '\n' + '  '.repeat(--indent) + '}\n' + '  '.repeat(indent) }
    else if (ch === ';') { out += ';\n' + '  '.repeat(indent) }
    else if (/\s/.test(ch)) { const prev = out[out.length-1]; if (prev && !/\s/.test(prev)) out += ' ' }
    else { out += ch }
  }
  return out.trim()
}

export function CssFormatter() {
  const [input, setInput] = useState('body{color:red;background:#fff} .btn{padding:8px 12px;}')
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => { if (saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300); return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) } }, [input])
  const output = useMemo(() => formatCss(input), [input])

  const copy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[220px] font-mono" value={input} onChange={e => setInput(e.target.value)} aria-label="CSS input" />
        <Textarea className="min-h-[220px] font-mono" value={output} readOnly aria-label="CSS formatted" />
      </div>
    </div>
  )
}

