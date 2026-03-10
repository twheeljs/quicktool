"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function UrlParser() {
  const LS_KEY = 'toolhub:url-parser:v1'
  const [text, setText] = useState('https://example.com:8080/path?a=1&b=2#frag')
  const [decodeParams, setDecodeParams] = useState(true)
  const [flattenSingles, setFlattenSingles] = useState(true)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const raw = localStorage.getItem(LS_KEY); if(raw){ const v = JSON.parse(raw); setText(v.text ?? text); setDecodeParams(!!v.decodeParams); setFlattenSingles(!!v.flattenSingles) } } catch {} }, [])
  useEffect(() => { if (saveTimer.current) window.clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, JSON.stringify({ text, decodeParams, flattenSingles })) } catch {} }, 300); return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) } }, [text, decodeParams, flattenSingles])

  const sample = () => setText('https://quicktool.dev/tools/url-parser?utm_source=toolhub&tag=a&tag=b#example')

  const data = useMemo(() => {
    if (!text.trim()) return { error: 'Enter a URL to parse.' }
    try {
      const u = new URL(text)
      const params: Record<string,string[]|string> = {}
      u.searchParams.forEach((v,k) => {
        const val = decodeParams ? decodeURIComponent(v) : v
        if (flattenSingles) {
          if (!(k in params)) params[k] = val
          else if (Array.isArray(params[k])) (params[k] as string[]).push(val)
          else params[k] = [params[k] as string, val]
        } else {
          if (!Array.isArray(params[k])) params[k] = []
          ;(params[k] as string[]).push(val)
        }
      })
      return {
        href: u.href, protocol: u.protocol, username: u.username, password: u.password, host: u.host, hostname: u.hostname, port: u.port, pathname: u.pathname, search: u.search, hash: u.hash, params
      }
    } catch {
      return { error: 'Invalid URL' }
    }
  }, [text, decodeParams, flattenSingles])
  const json = useMemo(() => JSON.stringify(data, null, 2), [data])
  const onCopy = async () => { try { await navigator.clipboard.writeText(json) } catch {} }
  const onCopyQuery = async () => { try { const u = new URL(text); await navigator.clipboard.writeText(u.search) } catch {} }
  const onClear = () => setText('')

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={(data as any).error}>Copy Output</Button>
        <Button variant="outline" onClick={onCopyQuery} disabled={(data as any).error || !text.includes('?')}>Copy Query</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={sample}>Sample</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input value={text} onChange={e=>setText(e.target.value)} aria-label="URL" placeholder="https://example.com/foo?bar=baz" />
          <div className="grid grid-cols-2 gap-2 text-sm">
            <label className="flex items-center gap-2"><Checkbox checked={decodeParams} onChange={e=>setDecodeParams(e.currentTarget.checked)} />Decode parameters</label>
            <label className="flex items-center gap-2"><Checkbox checked={flattenSingles} onChange={e=>setFlattenSingles(e.currentTarget.checked)} />Flatten single values</label>
          </div>
        </div>
        <Card><CardContent className="pt-4">
          {'error' in data ? (
            <div className="text-red-600 text-sm">{(data as any).error}</div>
          ) : (
            <pre className="text-sm overflow-auto whitespace-pre-wrap" aria-live="polite">{json}</pre>
          )}
        </CardContent></Card>
      </div>
    </div>
  )
}
