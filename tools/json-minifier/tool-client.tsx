"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-minifier:input'

export function JsonMinifier() {
  const [input, setInput] = useState('{\n  "a": 1\n}')
  const [error, setError] = useState<string | null>(null)
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => { if (saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300); return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) } }, [input])

  const output = useMemo(() => { try { setError(null); return JSON.stringify(JSON.parse(input)) } catch (e:any) { setError('Invalid JSON'); return '' } }, [input])
  const copy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }
  const sample = () => setInput('{\n  "name": "QuickTool",\n  "ok": true\n}')
  const clear = () => setInput('')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={copy} disabled={!output}>Copy Output</Button>
        <Button variant="outline" onClick={clear}>Clear</Button>
        <Button variant="outline" onClick={sample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[220px]" value={input} onChange={e => setInput(e.target.value)} aria-label="JSON input" />
        <Card><CardContent className="min-h-[220px]">{error ? <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{error}</div> : <pre className="overflow-auto whitespace-pre-wrap">{output}</pre>}</CardContent></Card>
      </div>
    </div>
  )
}

