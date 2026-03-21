"use client"
import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:open-graph-preview:v1'

export function OpenGraphPreview() {
  const [title, setTitle] = useState('10 Tips for Better Coffee - Expert Barista Guide')
  const [description, setDescription] = useState('Learn how to brew the perfect cup of coffee with these expert tips from professional baristas. From bean selection to brewing techniques.')
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=630&fit=crop')
  const [url, setUrl] = useState('https://example.com/coffee-tips')
  const [siteName, setSiteName] = useState('Coffee Blog')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setTitle(data.title ?? title)
        setDescription(data.description ?? description)
        setImageUrl(data.imageUrl ?? imageUrl)
        setUrl(data.url ?? url)
        setSiteName(data.siteName ?? siteName)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ title, description, imageUrl, url, siteName }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [title, description, imageUrl, url, siteName])

  const generateMetaTags = () => {
    return `<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:image" content="${imageUrl}" />
<meta property="og:url" content="${url}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${siteName}" />`
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateMetaTags())
    } catch {}
  }

  const onClear = () => {
    setTitle('')
    setDescription('')
    setImageUrl('')
    setUrl('')
    setSiteName('')
  }

  const displayUrl = (() => {
    try {
      const u = new URL(url)
      return u.hostname
    } catch {
      return url || 'example.com'
    }
  })()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy Meta Tags</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">og:title</label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter title..."
              className="mt-1"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{title.length} characters (recommended: 40-60)</p>
          </div>

          <div>
            <label className="text-sm font-medium">og:description</label>
            <Textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Enter description..."
              className="mt-1 min-h-[80px]"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description.length} characters (recommended: 150-200)</p>
          </div>

          <div>
            <label className="text-sm font-medium">og:image URL</label>
            <Input
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="mt-1"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Recommended: 1200x630 pixels</p>
          </div>

          <div>
            <label className="text-sm font-medium">og:url</label>
            <Input
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">og:site_name</label>
            <Input
              value={siteName}
              onChange={e => setSiteName(e.target.value)}
              placeholder="Your Website Name"
              className="mt-1"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium">Facebook/LinkedIn Preview</label>
          <Card className="border rounded-lg overflow-hidden max-w-[500px]">
            {imageUrl && (
              <div className="aspect-[1.91/1] bg-gray-100">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
              </div>
            )}
            <CardContent className="p-3 bg-gray-50 dark:bg-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{displayUrl}</p>
              <h3 className="font-semibold text-sm mt-1 line-clamp-2">{title || 'Page Title'}</h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{description || 'Page description...'}</p>
            </CardContent>
          </Card>

          <div>
            <label className="text-sm font-medium">Generated Meta Tags</label>
            <pre className="mt-1 bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs font-mono max-h-[200px]">
              {generateMetaTags()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
