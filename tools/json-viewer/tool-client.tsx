"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-viewer:input'

export function JsonViewer() {
  const [input, setInput] = useState('{"hello":"world"}')
  const [error, setError] = useState<string | null>(null)
  const saveTimer = useRef<number | null>(null)

  // Load persisted input
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) setInput(saved)
    } catch {}
  }, [])

  // Debounced persist
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try { localStorage.setItem(LS_KEY, input) } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const pretty = useMemo(() => {
    try {
      setError(null)
      return JSON.stringify(JSON.parse(input), null, 2)
    } catch (e: any) {
      setError('Invalid JSON')
      return ''
    }
  }, [input])

  const onClear = () => setInput('')
  const onSample = () => setInput('{"name":"QuickTool","tools":[{"name":"JSON Viewer"}]}')
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(pretty) } catch {}
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!pretty}>Copy Output</Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea
          className="font-mono min-h-[240px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="JSON input"
          placeholder="Paste JSON here…"
        />
        <Card>
          <CardContent className="min-h-[240px]">
            {error ? (
              <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{error}</div>
            ) : (
              <pre className="overflow-auto whitespace-pre-wrap">
                {pretty}
              </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
