"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:word-counter:input'

export function WordCounter() {
  const [input, setInput] = useState('Type text here…')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const stats = useMemo(() => {
    const chars = input.length
    const charsNoSpaces = input.replace(/\s+/g, '').length
    const lines = input.split(/\n/).length
    const words = input.trim() ? input.trim().split(/\s+/).length : 0
    return { chars, charsNoSpaces, lines, words }
  }, [input])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={async()=>{ const t = `Words: ${stats.words}\nChars: ${stats.chars}\nChars (no spaces): ${stats.charsNoSpaces}\nLines: ${stats.lines}`; try{ await navigator.clipboard.writeText(t) } catch{} }}>Copy Output</Button>
        <Button variant="outline" onClick={()=>setInput('')}>Clear</Button>
        <Button variant="outline" onClick={()=>setInput('Hello world')}>Sample</Button>
      </div>
      <Textarea className="min-h-[200px]" value={input} onChange={e => setInput(e.target.value)} aria-label="Text input" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
        <div><span className="font-medium">Words:</span> {stats.words}</div>
        <div><span className="font-medium">Characters:</span> {stats.chars}</div>
        <div><span className="font-medium">Chars (no spaces):</span> {stats.charsNoSpaces}</div>
        <div><span className="font-medium">Lines:</span> {stats.lines}</div>
      </div>
    </div>
  )
}
