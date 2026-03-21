"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:sitemap-generator:v1'

interface SitemapUrl {
  id: string
  loc: string
  priority: string
  changefreq: string
  lastmod?: string
}

const FREQUENCIES = [
  { value: 'always', label: 'Always' },
  { value: 'hourly', label: 'Hourly' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'never', label: 'Never' },
]

const PRIORITIES = [
  { value: '1.0', label: '1.0 (Highest)' },
  { value: '0.9', label: '0.9' },
  { value: '0.8', label: '0.8' },
  { value: '0.7', label: '0.7' },
  { value: '0.6', label: '0.6' },
  { value: '0.5', label: '0.5 (Medium)' },
  { value: '0.4', label: '0.4' },
  { value: '0.3', label: '0.3' },
  { value: '0.2', label: '0.2' },
  { value: '0.1', label: '0.1 (Lowest)' },
]

export function SitemapGenerator() {
  const [baseUrl, setBaseUrl] = useState('https://example.com')
  const [urls, setUrls] = useState<SitemapUrl[]>([
    { id: '1', loc: '/', priority: '1.0', changefreq: 'daily' },
    { id: '2', loc: '/about', priority: '0.8', changefreq: 'monthly' },
    { id: '3', loc: '/contact', priority: '0.7', changefreq: 'monthly' },
  ])
  const [newUrl, setNewUrl] = useState('')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setBaseUrl(data.baseUrl ?? baseUrl)
        setUrls(data.urls ?? urls)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ baseUrl, urls }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [baseUrl, urls])

  const generatedSitemap = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`
    urls.forEach(url => {
      const fullUrl = url.loc.startsWith('http') ? url.loc : baseUrl + url.loc
      xml += `  <url>
    <loc>${fullUrl}</loc>
    <priority>${url.priority}</priority>
    <changefreq>${url.changefreq}</changefreq>
    <lastmod>${url.lastmod || today}</lastmod>
  </url>
`
    })
    xml += '</urlset>'
    return xml
  }, [baseUrl, urls])

  const addUrl = () => {
    if (!newUrl.trim()) return
    setUrls([...urls, {
      id: Date.now().toString(),
      loc: newUrl.startsWith('/') ? newUrl : '/' + newUrl,
      priority: '0.5',
      changefreq: 'weekly'
    }])
    setNewUrl('')
  }

  const removeUrl = (id: string) => {
    setUrls(urls.filter(u => u.id !== id))
  }

  const updateUrl = (id: string, field: keyof SitemapUrl, value: string) => {
    setUrls(urls.map(u => u.id === id ? { ...u, [field]: value } : u))
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedSitemap)
    } catch {}
  }

  const onDownload = () => {
    const blob = new Blob([generatedSitemap], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sitemap.xml'
    a.click()
    URL.revokeObjectURL(url)
  }

  const onClear = () => {
    setUrls([])
    setBaseUrl('')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy Sitemap</Button>
        <Button variant="outline" onClick={onDownload}>Download XML</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Base URL</label>
            <Input
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
              placeholder="https://example.com"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Add URL</label>
            <div className="flex gap-2 mt-1">
              <Input
                value={newUrl}
                onChange={e => setNewUrl(e.target.value)}
                placeholder="/page or full URL"
                onKeyDown={e => e.key === 'Enter' && addUrl()}
              />
              <Button variant="outline" onClick={addUrl}>Add</Button>
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-auto">
            {urls.map(url => (
              <Card key={url.id}>
                <CardContent className="pt-3 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 space-y-2">
                      <Input
                        value={url.loc}
                        onChange={e => updateUrl(url.id, 'loc', e.target.value)}
                        placeholder="/path"
                        className="text-sm"
                      />
                      <div className="flex gap-2">
                        <Select
                          value={url.priority}
                          onValueChange={(v) => updateUrl(url.id, 'priority', v)}
                          options={PRIORITIES}
                          className="flex-1"
                        />
                        <Select
                          value={url.changefreq}
                          onValueChange={(v) => updateUrl(url.id, 'changefreq', v)}
                          options={FREQUENCIES}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeUrl(url.id)}>x</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Generated sitemap.xml</label>
            <span className="text-sm text-gray-500">{urls.length} URLs</span>
          </div>
          <Card>
            <CardContent className="pt-4">
              <pre className="font-mono text-xs whitespace-pre-wrap overflow-auto max-h-[500px]">
                {generatedSitemap}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Priority Guide</h3>
              <ul className="text-sm space-y-1 text-gray-600">
                <li><strong>1.0:</strong> Homepage, main landing pages</li>
                <li><strong>0.8-0.9:</strong> Important category/product pages</li>
                <li><strong>0.5-0.7:</strong> Regular content pages</li>
                <li><strong>0.1-0.4:</strong> Less important pages</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
