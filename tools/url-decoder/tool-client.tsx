"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:url-decoder:input'

export function UrlDecode() {
  const [input, setInput] = useState('name%3DJohn%20Doe%20%26%20city%3DNew%20York')
  const [error, setError] = useState<string | null>(null)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const output = useMemo(() => {
    try { setError(null); return decodeURIComponent(input) } catch (e: any) { setError('Invalid encoding'); return '' }
  }, [input])

  const onClear = () => setInput('')
  const onSample = () => setInput('q%3DRust%20%26%20page%3D1')
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!output}>Copy Output</Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[180px]" value={input} onChange={e => setInput(e.target.value)} aria-label="Encoded input" placeholder="Paste percent‑encoded text…" />
        <Card>
          <CardContent className="min-h-[180px]">
            {error ? <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{error}</div> : <pre className="overflow-auto whitespace-pre-wrap">{output}</pre>}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
