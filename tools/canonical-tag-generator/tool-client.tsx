"use client"
import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

const LS_KEY = 'toolhub:canonical-tag-generator:v1'

export function CanonicalTagGenerator() {
  const [canonicalUrl, setCanonicalUrl] = useState('https://example.com/products/coffee-beans')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setCanonicalUrl(data.canonicalUrl ?? canonicalUrl)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ canonicalUrl }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [canonicalUrl])

  const htmlTag = canonicalUrl
    ? `<link rel="canonical" href="${canonicalUrl}" />`
    : ''

  const httpHeader = canonicalUrl
    ? `Link: <${canonicalUrl}>; rel="canonical"`
    : ''

  const onCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(htmlTag)
    } catch {}
  }

  const onCopyHeader = async () => {
    try {
      await navigator.clipboard.writeText(httpHeader)
    } catch {}
  }

  const onClear = () => setCanonicalUrl('')

  const isValidUrl = (() => {
    try {
      new URL(canonicalUrl)
      return true
    } catch {
      return false
    }
  })()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopyHtml} disabled={!isValidUrl}>Copy HTML Tag</Button>
        <Button variant="outline" onClick={onCopyHeader} disabled={!isValidUrl}>Copy HTTP Header</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Canonical URL</label>
            <Input
              value={canonicalUrl}
              onChange={e => setCanonicalUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="mt-1"
            />
            {canonicalUrl && !isValidUrl && (
              <p className="text-xs text-red-600 mt-1">Please enter a valid URL including https://</p>
            )}
          </div>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">What is a Canonical Tag?</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A canonical tag tells search engines which URL is the preferred version
                when multiple URLs contain similar or identical content. This helps prevent
                duplicate content issues and consolidates ranking signals.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">When to Use Canonical Tags</h3>
              <ul className="text-sm space-y-1 text-gray-600 list-disc pl-5">
                <li>URLs with tracking parameters (utm_source, etc.)</li>
                <li>Session ID URLs</li>
                <li>Print-friendly versions</li>
                <li>Mobile/AMP versions</li>
                <li>HTTP vs HTTPS versions</li>
                <li>www vs non-www versions</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">HTML Tag</h3>
                <Button variant="outline" size="sm" onClick={onCopyHtml} disabled={!isValidUrl}>Copy</Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Add this to the &lt;head&gt; section of your page:</p>
              <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm font-mono">
                {htmlTag || '<link rel="canonical" href="..." />'}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">HTTP Header</h3>
                <Button variant="outline" size="sm" onClick={onCopyHeader} disabled={!isValidUrl}>Copy</Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Use for PDFs, images, or other non-HTML resources:</p>
              <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm font-mono">
                {httpHeader || 'Link: <...>; rel="canonical"'}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Best Practices</h3>
              <ul className="text-sm space-y-1 text-gray-600 list-disc pl-5">
                <li>Use absolute URLs (include https://)</li>
                <li>Point to the original, not a redirect</li>
                <li>Use one canonical tag per page</li>
                <li>Self-reference canonical on the canonical page</li>
                <li>Make sure the canonical URL is indexable</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
