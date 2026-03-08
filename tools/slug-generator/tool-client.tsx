"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:slug-generator:input'

function slugify(s: string) {
  return s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function SlugGenerator() {
  const [input, setInput] = useState('Hello world from QuickTool!')
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const out = useMemo(() => slugify(input), [input])

  return (
    <div className="space-y-3">
      <Input value={input} onChange={e => setInput(e.target.value)} aria-label="Text input" placeholder="Enter title or phrase…" />
      <Card><CardContent className="py-3 font-mono">{out}</CardContent></Card>
    </div>
  )
}

