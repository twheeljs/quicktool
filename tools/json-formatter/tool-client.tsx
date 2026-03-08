"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-formatter:input'

export function JsonFormatter() {
  const [input, setInput] = useState('{"hello":"world"}')
  const [error, setError] = useState<string | null>(null)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const output = useMemo(() => {
    try {
      setError(null)
      return JSON.stringify(JSON.parse(input), null, 2)
    } catch (e: any) {
      setError(e?.message ? `Invalid JSON: ${e.message}` : 'Invalid JSON')
      return ''
    }
  }, [input])

  const onClear = () => setInput('')
  const onSample = () => setInput('{"name":"QuickTool","ok":true}')
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!output}>Copy Output</Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[240px]" value={input} onChange={e => setInput(e.target.value)} aria-label="JSON input" placeholder="Paste JSON here…" />
        <Card>
          <CardContent className="min-h-[240px]">
            {error ? (
              <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{error}</div>
            ) : (
              <pre className="overflow-auto whitespace-pre-wrap">{output}</pre>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

