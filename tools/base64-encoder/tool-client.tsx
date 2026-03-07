"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:base64-encoder:input'

export function Base64Encode() {
  const [input, setInput] = useState('Hello World!')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const output = useMemo(() => {
    try {
      return btoa(unescape(encodeURIComponent(input)))
    } catch {
      return ''
    }
  }, [input])

  const onClear = () => setInput('')
  const onSample = () => setInput('Sample Base64 data')
  const onCopy = async () => { try { await navigator.clipboard.writeText(output) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!output}>Copy Output</Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="font-mono min-h-[180px]" value={input} onChange={e => setInput(e.target.value)} aria-label="Text input" placeholder="Type or paste text…" />
        <Card>
          <CardContent className="min-h-[180px]">
            <pre className="overflow-auto whitespace-pre-wrap">{output}</pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
