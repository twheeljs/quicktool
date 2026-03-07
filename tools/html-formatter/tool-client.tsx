"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:html-formatter:input'

function formatHtml(input: string) {
  const tokens = input.replace(/>\s+</g, '><').split(/(<[^>]+>)/g).filter(Boolean)
  let indent = 0
  const out: string[] = []
  for (const t of tokens) {
    if (t.startsWith('</')) { indent = Math.max(0, indent - 1); out.push('  '.repeat(indent) + t) }
    else if (/^<[^!][^>]*\/>$/.test(t) || /^<[^>]*>\s*$/.test(t) && /^<\w+[^>]*>$/.test(t) && /<\w+[^>]*>/.test(t) && t.endsWith('/>')) { out.push('  '.repeat(indent) + t) }
    else if (/^<[^!][^>]*>$/.test(t) && !/^<[^>]*\/>$/.test(t) && !/^<\/(.+)>$/.test(t) && !/^<!/.test(t) && !/^<\?/.test(t) && !/^<input|<br|<img/.test(t.toLowerCase())) {
      out.push('  '.repeat(indent) + t)
      indent++
    } else if (/^<[^>]+>$/.test(t)) {
      out.push('  '.repeat(indent) + t)
      if (/^<\w+[^>]*>\s*$/.test(t) && /<\/(.+)>$/.test(tokens[1] || '')) { /* noop */ }
    } else {
      if (t.trim()) out.push('  '.repeat(indent) + t.trim())
    }
  }
  return out.join('\n')
}

export function HtmlFormatter() {
  const [input, setInput] = useState('<div><span>Hello</span><b>World</b></div>')
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => { if (saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300); return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) } }, [input])
  const output = useMemo(() => formatHtml(input), [input])
  const copy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-sm"><Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[220px] font-mono" value={input} onChange={e => setInput(e.target.value)} aria-label="HTML input" />
        <Textarea className="min-h-[220px] font-mono" value={output} readOnly aria-label="HTML formatted" />
      </div>
    </div>
  )
}

