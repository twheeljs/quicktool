"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:case-converter:input'

function toTitleCase(s: string) { return s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) }
function words(s: string) { return s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean) }
function toSnake(s: string) { return words(s).map(w => w.toLowerCase()).join('_') }
function toKebab(s: string) { return words(s).map(w => w.toLowerCase()).join('-') }
function toCamel(s: string) { const ws = words(s).map(w => w.toLowerCase()); return ws[0] + ws.slice(1).map(w => w.charAt(0).toUpperCase()+w.slice(1)).join('') }
function toPascal(s: string) { return words(s).map(w => w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join('') }

export function CaseConverter() {
  const [input, setInput] = useState('Hello world from ToolHub')
  const [mode, setMode] = useState<'upper'|'lower'|'title'|'snake'|'kebab'|'camel'|'pascal'>('kebab')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const output = useMemo(() => {
    switch (mode) {
      case 'upper': return input.toUpperCase()
      case 'lower': return input.toLowerCase()
      case 'title': return toTitleCase(input)
      case 'snake': return toSnake(input)
      case 'kebab': return toKebab(input)
      case 'camel': return toCamel(input)
      case 'pascal': return toPascal(input)
    }
  }, [input, mode])

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <label className="text-sm">Mode</label>
        <select className="border rounded px-2 py-1" value={mode} onChange={e => setMode(e.target.value as any)} aria-label="Case mode">
          <option value="upper">UPPERCASE</option>
          <option value="lower">lowercase</option>
          <option value="title">Title Case</option>
          <option value="snake">snake_case</option>
          <option value="kebab">kebab-case</option>
          <option value="camel">camelCase</option>
          <option value="pascal">PascalCase</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[160px]" value={input} onChange={e => setInput(e.target.value)} aria-label="Text input" />
        <Textarea className="min-h-[160px]" value={output} readOnly aria-label="Converted output" />
      </div>
    </div>
  )
}
