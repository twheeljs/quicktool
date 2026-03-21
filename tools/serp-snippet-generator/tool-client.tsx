"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:serp-snippet-generator:v1'

export function SerpSnippetGenerator() {
  const [keyword, setKeyword] = useState('best coffee beans')
  const [title, setTitle] = useState('Best Coffee Beans 2024: Top Picks for Every Taste')
  const [description, setDescription] = useState('Discover the best coffee beans for espresso, pour-over, and cold brew. Expert reviews and buying guide to help you find your perfect roast.')
  const [url, setUrl] = useState('https://example.com/best-coffee-beans')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setKeyword(data.keyword ?? keyword)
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
        localStorage.setItem(LS_KEY, JSON.stringify({ keyword, title, description, url }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [keyword, title, description, url])

  const titleLength = title.length
  const descLength = description.length

  const titleStatus = useMemo(() => {
    if (titleLength === 0) return { color: 'text-gray-500', text: 'Enter a title' }
    if (titleLength <= 60) return { color: 'text-green-600', text: 'Good length' }
    if (titleLength <= 70) return { color: 'text-yellow-600', text: 'May be truncated' }
    return { color: 'text-red-600', text: 'Too long - will be truncated' }
  }, [titleLength])

  const descStatus = useMemo(() => {
    if (descLength === 0) return { color: 'text-gray-500', text: 'Enter a description' }
    if (descLength <= 160) return { color: 'text-green-600', text: 'Good length' }
    if (descLength <= 300) return { color: 'text-yellow-600', text: 'May be truncated' }
    return { color: 'text-red-600', text: 'Too long - will be truncated' }
  }, [descLength])

  const keywordInTitle = keyword && title.toLowerCase().includes(keyword.toLowerCase())
  const keywordInDesc = keyword && description.toLowerCase().includes(keyword.toLowerCase())

  const displayUrl = useMemo(() => {
    try {
      const u = new URL(url)
      return u.hostname + u.pathname
    } catch {
      return url || 'example.com'
    }
  }, [url])

  const highlightKeyword = (text: string, maxLen: number) => {
    const truncated = text.length > maxLen ? text.slice(0, maxLen - 3) + '...' : text
    if (!keyword.trim()) return truncated

    const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = truncated.split(regex)

    return parts.map((part, i) =>
      regex.test(part) ? <mark key={i} className="bg-yellow-200 rounded px-0.5">{part}</mark> : part
    )
  }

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
    setKeyword('')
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
            <label className="text-sm font-medium">Focus Keyword</label>
            <Input
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              placeholder="Enter focus keyword..."
              className="mt-1"
            />
            <div className="flex gap-4 mt-1 text-xs">
              <span className={keywordInTitle ? 'text-green-600' : 'text-red-600'}>
                {keywordInTitle ? 'Keyword in title' : 'Add keyword to title'}
              </span>
              <span className={keywordInDesc ? 'text-green-600' : 'text-red-600'}>
                {keywordInDesc ? 'Keyword in description' : 'Add keyword to description'}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Title Tag</label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter page title..."
              className="mt-1"
            />
            <p className={`text-xs mt-1 ${titleStatus.color}`}>
              {titleLength} characters - {titleStatus.text}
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
            <p className={`text-xs mt-1 ${descStatus.color}`}>
              {descLength} characters - {descStatus.text}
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
          <Card className="border rounded-lg shadow-sm max-w-[600px]">
            <CardContent className="p-4">
              <div className="space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{displayUrl}</p>
                <h3 className="text-blue-700 text-xl font-normal hover:underline cursor-pointer line-clamp-2">
                  {title ? highlightKeyword(title, 60) : 'Page Title'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">
                  {description ? highlightKeyword(description, 160) : 'Meta description will appear here...'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">SEO Checklist</h3>
              <ul className="space-y-1 text-sm">
                <li className={titleLength >= 30 && titleLength <= 60 ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}>
                  {titleLength >= 30 && titleLength <= 60 ? 'Title length is optimal (30-60 chars)' : 'Title should be 30-60 characters'}
                </li>
                <li className={descLength >= 120 && descLength <= 160 ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}>
                  {descLength >= 120 && descLength <= 160 ? 'Description length is optimal' : 'Description should be 120-160 characters'}
                </li>
                <li className={keywordInTitle ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}>
                  {keywordInTitle ? 'Keyword appears in title' : 'Add keyword to title'}
                </li>
                <li className={keywordInDesc ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}>
                  {keywordInDesc ? 'Keyword appears in description' : 'Add keyword to description'}
                </li>
              </ul>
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
