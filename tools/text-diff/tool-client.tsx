"use client"
import { useState, useMemo } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

function lineDiff(a: string, b: string) {
  const aLines = a.split(/\n/)
  const bLines = b.split(/\n/)
  const aSet = new Set(aLines)
  const bSet = new Set(bLines)
  const removed = aLines.filter(l => !bSet.has(l))
  const added = bLines.filter(l => !aSet.has(l))
  return { added, removed }
}

export function TextDiff() {
  const [left, setLeft] = useState('hello\nworld')
  const [right, setRight] = useState('hello\nToolHub')
  const diff = useMemo(() => lineDiff(left, right), [left, right])

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea className="min-h-[180px] font-mono" value={left} onChange={e => setLeft(e.target.value)} aria-label="Left text" />
        <Textarea className="min-h-[180px] font-mono" value={right} onChange={e => setRight(e.target.value)} aria-label="Right text" />
      </div>
      <Card>
        <CardContent>
          <div className="text-sm mb-2">Added lines (+): {diff.added.length}, Removed lines (−): {diff.removed.length}</div>
          <pre className="overflow-auto whitespace-pre-wrap">
{diff.added.map(l => `+ ${l}`).join('\n')}
{diff.removed.length ? '\n' : ''}
{diff.removed.map(l => `- ${l}`).join('\n')}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

