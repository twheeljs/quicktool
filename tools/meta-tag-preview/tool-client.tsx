"use client"
import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:meta-tag-preview:v1'

export function MetaTagPreview() {
  const [title, setTitle] = useState('Best Coffee Shops in Seattle - Local Guide 2024')
  const [description, setDescription] = useState('Discover the top-rated coffee shops in Seattle. From cozy cafes to artisan roasters, find your perfect cup of coffee in the Emerald City.')
  const [url, setUrl] = useState('https://example.com/coffee-shops-seattle')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setTitle(data.title ?? title)
        setDescription(data.description ?? description)
        setUrl(data.url ?? url)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ title, description, url }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [title, description, url])

  const titleLength = title.length
  const descLength = description.length
  const titleWarn = titleLength > 60
  const descWarn = descLength > 160

  const displayTitle = titleLength > 60 ? title.slice(0, 57) + '...' : title
  const displayDesc = descLength > 160 ? description.slice(0, 157) + '...' : description

  const displayUrl = (() => {
    try {
      const u = new URL(url)
      return u.hostname + u.pathname
    } catch {
      return url
    }
  })()

  const generateMetaTags = () => {
    return `<title>${title}</title>
<meta name="description" content="${description}" />`
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateMetaTags())
    } catch {}
  }

  const onClear = () => {
    setTitle('')
    setDescription('')
    setUrl('')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy Meta Tags</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Page Title</label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter page title..."
              className="mt-1"
            />
            <p className={`text-xs mt-1 ${titleWarn ? 'text-orange-600' : 'text-gray-500 dark:text-gray-400'}`}>
              {titleLength} characters {titleWarn && '(recommended: 50-60)'}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium">Meta Description</label>
            <Textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Enter meta description..."
              className="mt-1 min-h-[100px]"
            />
            <p className={`text-xs mt-1 ${descWarn ? 'text-orange-600' : 'text-gray-500 dark:text-gray-400'}`}>
              {descLength} characters {descWarn && '(recommended: 150-160)'}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium">Page URL</label>
            <Input
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="mt-1"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium">Google SERP Preview</label>
          <Card className="border rounded-lg shadow-sm">
            <CardContent className="p-4">
              <div className="space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{displayUrl}</p>
                <h3 className="text-blue-700 text-lg font-medium hover:underline cursor-pointer line-clamp-2">
                  {displayTitle || 'Page Title'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                  {displayDesc || 'Meta description will appear here...'}
                </p>
              </div>
            </CardContent>
          </Card>

          <div>
            <label className="text-sm font-medium">Generated Meta Tags</label>
            <pre className="mt-1 bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs font-mono">
              {generateMetaTags()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
