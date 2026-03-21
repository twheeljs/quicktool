"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const LS_KEY = 'toolhub:html-to-markdown:v1'

const SAMPLE_HTML = `<h1>Welcome to HTML</h1>
<p>This is a <strong>bold</strong> statement and this is <em>italic</em> text.</p>

<h2>Features</h2>
<p>Here's what you can do:</p>

<ul>
  <li>Create <strong>lists</strong></li>
  <li>Add <a href="https://example.com">links</a></li>
  <li>Write <code>inline code</code></li>
</ul>

<h3>Code Block</h3>
<pre><code>function hello() {
  console.log("Hello, World!");
}</code></pre>

<blockquote>
  <p>This is a blockquote.</p>
</blockquote>

<hr>

<p>Visit <a href="https://quicktool.dev">QuickTool</a> for more tools!</p>`

export function HtmlToMarkdown() {
  const [html, setHtml] = useState(SAMPLE_HTML)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        setHtml(saved)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, html)
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [html])

  const markdown = useMemo(() => {
    return htmlToMarkdown(html)
  }, [html])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
    } catch {}
  }

  const onClear = () => setHtml('')
  const onSample = () => setHtml(SAMPLE_HTML)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy Markdown</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">HTML Input</label>
          <Textarea
            value={html}
            onChange={e => setHtml(e.target.value)}
            placeholder="Enter HTML..."
            className="mt-1 min-h-[400px] font-mono text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Markdown Output</label>
          <Textarea
            value={markdown}
            readOnly
            className="mt-1 min-h-[400px] font-mono text-sm"
          />
        </div>
      </div>
    </div>
  )
}

// Simple HTML to Markdown converter
function htmlToMarkdown(html: string): string {
  let md = html

  // Remove doctype and html/head/body tags
  md = md.replace(/<!DOCTYPE[^>]*>/gi, '')
  md = md.replace(/<\/?html[^>]*>/gi, '')
  md = md.replace(/<\/?head[^>]*>/gi, '')
  md = md.replace(/<\/?body[^>]*>/gi, '')

  // Headings
  md = md.replace(/<h1[^>]*>(.*?)<\/h1>/gis, '\n# $1\n\n')
  md = md.replace(/<h2[^>]*>(.*?)<\/h2>/gis, '\n## $1\n\n')
  md = md.replace(/<h3[^>]*>(.*?)<\/h3>/gis, '\n### $1\n\n')
  md = md.replace(/<h4[^>]*>(.*?)<\/h4>/gis, '\n#### $1\n\n')
  md = md.replace(/<h5[^>]*>(.*?)<\/h5>/gis, '\n##### $1\n\n')
  md = md.replace(/<h6[^>]*>(.*?)<\/h6>/gis, '\n###### $1\n\n')

  // Paragraphs
  md = md.replace(/<p[^>]*>(.*?)<\/p>/gis, '\n$1\n\n')

  // Line breaks
  md = md.replace(/<br\s*\/?>/gi, '\n')

  // Bold
  md = md.replace(/<(strong|b)[^>]*>(.*?)<\/(strong|b)>/gis, '**$2**')

  // Italic
  md = md.replace(/<(em|i)[^>]*>(.*?)<\/(em|i)>/gis, '*$2*')

  // Code (inline)
  md = md.replace(/<code[^>]*>(.*?)<\/code>/gis, '`$1`')

  // Pre/code blocks
  md = md.replace(/<pre[^>]*><code[^>]*>(.*?)<\/code><\/pre>/gis, '\n```\n$1\n```\n\n')
  md = md.replace(/<pre[^>]*>(.*?)<\/pre>/gis, '\n```\n$1\n```\n\n')

  // Links
  md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gis, '[$2]($1)')

  // Images
  md = md.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)')
  md = md.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, '![]($1)')

  // Unordered lists
  md = md.replace(/<ul[^>]*>(.*?)<\/ul>/gis, (_, content) => {
    const items = content.replace(/<li[^>]*>(.*?)<\/li>/gis, '- $1\n')
    return '\n' + items + '\n'
  })

  // Ordered lists
  md = md.replace(/<ol[^>]*>(.*?)<\/ol>/gis, (_, content) => {
    let counter = 1
    const items = content.replace(/<li[^>]*>(.*?)<\/li>/gis, () => `${counter++}. $1\n`)
    return '\n' + items + '\n'
  })

  // Blockquotes
  md = md.replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gis, (_, content) => {
    const lines = content.trim().split('\n')
    return '\n' + lines.map((l: string) => '> ' + l.trim()).join('\n') + '\n\n'
  })

  // Horizontal rules
  md = md.replace(/<hr\s*\/?>/gi, '\n---\n\n')

  // Tables (simple conversion)
  md = md.replace(/<table[^>]*>(.*?)<\/table>/gis, (_, content) => {
    let tableMd = '\n'
    const rows = content.match(/<tr[^>]*>.*?<\/tr>/gis) || []
    let isFirstRow = true
    rows.forEach((row: string) => {
      const cells = row.match(/<t[hd][^>]*>.*?<\/t[hd]>/gis) || []
      const cellContents = cells.map((c: string) =>
        c.replace(/<t[hd][^>]*>(.*?)<\/t[hd]>/gis, '$1').trim()
      )
      tableMd += '| ' + cellContents.join(' | ') + ' |\n'
      if (isFirstRow) {
        tableMd += '| ' + cellContents.map(() => '---').join(' | ') + ' |\n'
        isFirstRow = false
      }
    })
    return tableMd + '\n'
  })

  // Remove remaining HTML tags
  md = md.replace(/<[^>]+>/g, '')

  // Decode HTML entities
  md = md.replace(/&amp;/g, '&')
  md = md.replace(/&lt;/g, '<')
  md = md.replace(/&gt;/g, '>')
  md = md.replace(/&quot;/g, '"')
  md = md.replace(/&#39;/g, "'")
  md = md.replace(/&nbsp;/g, ' ')

  // Clean up extra whitespace
  md = md.replace(/\n{3,}/g, '\n\n')
  md = md.trim()

  return md
}
