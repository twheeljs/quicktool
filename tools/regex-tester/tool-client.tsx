"use client"
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

export function RegexTester() {
  const [pattern, setPattern] = useState('foo+')
  const [flags, setFlags] = useState('g')
  const [text, setText] = useState('foobar foooo bar')

  const result = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags)
      const matches: Array<{ match: string; index: number }> = []
      let m: RegExpExecArray | null
      if (!flags.includes('g')) {
        const single = re.exec(text)
        if (single) matches.push({ match: single[0], index: single.index })
      } else {
        while ((m = re.exec(text)) !== null) {
          matches.push({ match: m[0], index: m.index })
          if (m[0] === '') re.lastIndex++ // avoid zero-length infinite loop
        }
      }
      return { ok: true as const, matches }
    } catch (e: any) {
      return { ok: false as const, error: e?.message || 'Invalid pattern' }
    }
  }, [pattern, flags, text])

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3">
        <Input value={pattern} onChange={e => setPattern(e.target.value)} placeholder="Pattern (e.g. foo+)" aria-label="Regex pattern" />
        <Input value={flags} onChange={e => setFlags(e.target.value)} placeholder="Flags (e.g. g, i, m)" aria-label="Regex flags" />
      </div>
      <Textarea className="font-mono min-h-[160px]" value={text} onChange={e => setText(e.target.value)} aria-label="Test text" />
      <Card>
        <CardContent>
          {result.ok ? (
            <div className="text-sm">
              <div className="mb-2">Matches: {result.matches.length}</div>
              <ul className="list-disc pl-5">
                {result.matches.map((m, i) => (
                  <li key={i}><code>{m.match}</code> at index {m.index}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div role="alert" className="border rounded p-2 bg-red-50 text-red-700">{result.error}</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

