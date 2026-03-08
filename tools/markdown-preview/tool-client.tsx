"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:markdown-preview:input'

function escapeHtml(s: string) {
  const map: Record<'&'|'<'|'>'|'"'|'\'', string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    '\'': '&#39;'
  }
  return s.replace(/[&<>"']/g, (c) => map[c as keyof typeof map])
}

function renderMd(md: string) {
  const esc = escapeHtml(md)
  let html = esc
  // code blocks
  html = html.replace(/```([\s\S]*?)```/g, (_m, p1) => `<pre><code>${p1}</code></pre>`) // already escaped
  // headings
  html = html.replace(/^######\s*(.*)$/gm, '<h6>$1</h6>')
             .replace(/^#####\s*(.*)$/gm, '<h5>$1</h5>')
             .replace(/^####\s*(.*)$/gm, '<h4>$1</h4>')
             .replace(/^###\s*(.*)$/gm, '<h3>$1</h3>')
             .replace(/^##\s*(.*)$/gm, '<h2>$1</h2>')
             .replace(/^#\s*(.*)$/gm, '<h1>$1</h1>')
  // bold, italic, inline code
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
             .replace(/\*(.+?)\*/g, '<em>$1</em>')
             .replace(/`([^`]+?)`/g, '<code>$1</code>')
  // links
  html = html.replace(/\[(.+?)\]\((https?:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer noopener">$1</a>')
  // paragraphs
  html = html.split(/\n\n+/).map(p => /<h\d|<pre|<ul|<ol|<p|<blockquote/.test(p) ? p : `<p>${p.replace(/\n/g, '<br/>')}</p>`).join('')
  return html
}

export function MarkdownPreview() {
  const [input, setInput] = useState('# Hello\n\nWrite **Markdown** here.')
  const saveTimer = useRef<number | null>(null)
  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) setInput(v) } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, input) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  const html = useMemo(() => renderMd(input), [input])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Textarea className="min-h-[280px] font-mono" value={input} onChange={e => setInput(e.target.value)} aria-label="Markdown input" />
      <Card>
        <CardContent className="min-h-[280px] prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
      </Card>
    </div>
  )
}
