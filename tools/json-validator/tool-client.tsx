"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:json-validator:input'

export function JsonValidator() {
  const [input, setInput] = useState('{"hello":"world"}')
  const [saveTimer, setSaveTimer] = useState<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer) window.clearTimeout(saveTimer)
    const t = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    setSaveTimer(t)
    return () => { if (t) window.clearTimeout(t) }
  }, [input])

  const validation = useMemo(() => {
    try {
      JSON.parse(input)
      return { ok: true as const, message: 'Valid JSON' }
    } catch (e: any) {
      return { ok: false as const, message: e?.message || 'Invalid JSON' }
    }
  }, [input])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Textarea className="font-mono min-h-[240px]" value={input} onChange={e => setInput(e.target.value)} aria-label="JSON input" placeholder="Paste JSON here…" />
      <Card>
        <CardContent className="min-h-[240px] flex items-center">
          <div className={validation.ok ? 'text-green-700' : 'text-red-700'}>
            {validation.message}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

