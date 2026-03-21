"use client"
import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:twitter-card-preview:v1'

export function TwitterCardPreview() {
  const [cardType, setCardType] = useState<'summary' | 'summary_large_image'>('summary_large_image')
  const [title, setTitle] = useState('10 Tips for Better Coffee - Expert Barista Guide')
  const [description, setDescription] = useState('Learn how to brew the perfect cup of coffee with these expert tips from professional baristas.')
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=600&fit=crop')
  const [site, setSite] = useState('@quicktool')
  const [creator, setCreator] = useState('@quicktool')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setCardType(data.cardType ?? cardType)
        setTitle(data.title ?? title)
        setDescription(data.description ?? description)
        setImageUrl(data.imageUrl ?? imageUrl)
        setSite(data.site ?? site)
        setCreator(data.creator ?? creator)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ cardType, title, description, imageUrl, site, creator }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [cardType, title, description, imageUrl, site, creator])

  const generateMetaTags = () => {
    let tags = `<meta name="twitter:card" content="${cardType}" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />`
    if (imageUrl) tags += `\n<meta name="twitter:image" content="${imageUrl}" />`
    if (site) tags += `\n<meta name="twitter:site" content="${site}" />`
    if (creator) tags += `\n<meta name="twitter:creator" content="${creator}" />`
    return tags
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
    setSite('')
    setCreator('')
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
            <label className="text-sm font-medium">Card Type</label>
            <Select
              value={cardType}
              onValueChange={(v) => setCardType(v as 'summary' | 'summary_large_image')}
              options={[
                { value: 'summary', label: 'Summary (small image)' },
                { value: 'summary_large_image', label: 'Summary Large Image' }
              ]}
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Title</label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter title..."
              className="mt-1"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{title.length} characters (max: 70)</p>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Enter description..."
              className="mt-1 min-h-[80px]"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description.length} characters (max: 200)</p>
          </div>

          <div>
            <label className="text-sm font-medium">Image URL</label>
            <Input
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="mt-1"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{cardType === 'summary_large_image' ? 'Recommended: 1200x600' : 'Recommended: 120x120'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Site (@username)</label>
              <Input
                value={site}
                onChange={e => setSite(e.target.value)}
                placeholder="@username"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Creator (@username)</label>
              <Input
                value={creator}
                onChange={e => setCreator(e.target.value)}
                placeholder="@username"
                className="mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium">Twitter/X Preview</label>
          {cardType === 'summary_large_image' ? (
            <Card className="border rounded-xl overflow-hidden max-w-[504px]">
              {imageUrl && (
                <div className="aspect-[2/1] bg-gray-100">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                </div>
              )}
              <CardContent className="p-3 bg-gray-50 dark:bg-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400">example.com</p>
                <h3 className="font-semibold text-sm mt-1 line-clamp-2">{title || 'Page Title'}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{description || 'Page description...'}</p>
              </CardContent>
            </Card>
          ) : (
            <Card className="border rounded-xl overflow-hidden max-w-[504px]">
              <CardContent className="p-0 flex bg-gray-50 dark:bg-gray-800">
                <div className="w-[120px] h-[120px] flex-shrink-0 bg-gray-200 dark:bg-gray-700">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                  )}
                </div>
                <div className="p-3 flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">example.com</p>
                  <h3 className="font-semibold text-sm mt-1 line-clamp-2">{title || 'Page Title'}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{description || 'Page description...'}</p>
                </div>
              </CardContent>
            </Card>
          )}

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
