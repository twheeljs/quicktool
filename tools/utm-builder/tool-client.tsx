"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:utm-builder:v1'

interface UtmParams {
  source: string
  medium: string
  campaign: string
  term: string
  content: string
}

const SOURCE_OPTIONS = [
  { value: 'google', label: 'Google' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter/X' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'newsletter', label: 'Newsletter' },
  { value: 'email', label: 'Email' },
  { value: 'custom', label: 'Custom...' },
]

const MEDIUM_OPTIONS = [
  { value: 'cpc', label: 'CPC (Paid Search)' },
  { value: 'email', label: 'Email' },
  { value: 'social', label: 'Social' },
  { value: 'display', label: 'Display Ads' },
  { value: 'referral', label: 'Referral' },
  { value: 'organic', label: 'Organic' },
  { value: 'affiliate', label: 'Affiliate' },
  { value: 'video', label: 'Video' },
  { value: 'custom', label: 'Custom...' },
]

export function UtmBuilder() {
  const [baseUrl, setBaseUrl] = useState('https://example.com/products')
  const [utm, setUtm] = useState<UtmParams>({
    source: 'newsletter',
    medium: 'email',
    campaign: 'summer_sale_2024',
    term: '',
    content: ''
  })
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setBaseUrl(data.baseUrl ?? baseUrl)
        setUtm(data.utm ?? utm)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ baseUrl, utm }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [baseUrl, utm])

  const generatedUrl = useMemo(() => {
    try {
      const url = new URL(baseUrl)
      if (utm.source) url.searchParams.set('utm_source', utm.source)
      if (utm.medium) url.searchParams.set('utm_medium', utm.medium)
      if (utm.campaign) url.searchParams.set('utm_campaign', utm.campaign)
      if (utm.term) url.searchParams.set('utm_term', utm.term)
      if (utm.content) url.searchParams.set('utm_content', utm.content)
      return url.toString()
    } catch {
      return baseUrl
    }
  }, [baseUrl, utm])

  const updateUtm = (field: keyof UtmParams, value: string) => {
    setUtm(prev => ({ ...prev, [field]: value }))
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl)
    } catch {}
  }

  const onClear = () => {
    setBaseUrl('')
    setUtm({ source: '', medium: '', campaign: '', term: '', content: '' })
  }

  const isValidUrl = (() => {
    try {
      new URL(baseUrl)
      return true
    } catch {
      return false
    }
  })()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!isValidUrl}>Copy URL</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Destination URL</label>
            <Input
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="mt-1"
            />
            {!isValidUrl && baseUrl && (
              <p className="text-xs text-red-600 mt-1">Enter a valid URL including https://</p>
            )}
          </div>

          <Card>
            <CardContent className="pt-4 space-y-3">
              <h3 className="font-medium">Required Parameters</h3>

              <div>
                <label className="text-sm">Campaign Source *</label>
                <Input
                  value={utm.source}
                  onChange={e => updateUtm('source', e.target.value)}
                  placeholder="google, newsletter, facebook..."
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Where is the traffic coming from?</p>
              </div>

              <div>
                <label className="text-sm">Campaign Medium *</label>
                <Input
                  value={utm.medium}
                  onChange={e => updateUtm('medium', e.target.value)}
                  placeholder="cpc, email, social..."
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">What type of marketing medium?</p>
              </div>

              <div>
                <label className="text-sm">Campaign Name *</label>
                <Input
                  value={utm.campaign}
                  onChange={e => updateUtm('campaign', e.target.value)}
                  placeholder="summer_sale, product_launch..."
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">What is this campaign called?</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 space-y-3">
              <h3 className="font-medium">Optional Parameters</h3>

              <div>
                <label className="text-sm">Campaign Term</label>
                <Input
                  value={utm.term}
                  onChange={e => updateUtm('term', e.target.value)}
                  placeholder="running+shoes"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Keywords for paid search</p>
              </div>

              <div>
                <label className="text-sm">Campaign Content</label>
                <Input
                  value={utm.content}
                  onChange={e => updateUtm('content', e.target.value)}
                  placeholder="button_a, hero_image..."
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Differentiate ads or links</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Generated URL</h3>
              <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm font-mono break-all max-h-[200px]">
                {generatedUrl || 'https://example.com?utm_source=...'}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Parameter Breakdown</h3>
              <div className="space-y-1 text-sm font-mono">
                {utm.source && <p><span className="text-gray-500 dark:text-gray-400">utm_source=</span>{utm.source}</p>}
                {utm.medium && <p><span className="text-gray-500 dark:text-gray-400">utm_medium=</span>{utm.medium}</p>}
                {utm.campaign && <p><span className="text-gray-500 dark:text-gray-400">utm_campaign=</span>{utm.campaign}</p>}
                {utm.term && <p><span className="text-gray-500 dark:text-gray-400">utm_term=</span>{utm.term}</p>}
                {utm.content && <p><span className="text-gray-500 dark:text-gray-400">utm_content=</span>{utm.content}</p>}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Naming Best Practices</h3>
              <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300 list-disc pl-5">
                <li>Use lowercase for consistency</li>
                <li>Use underscores instead of spaces</li>
                <li>Keep names short but descriptive</li>
                <li>Use a consistent naming convention</li>
                <li>Document your naming conventions</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Common Examples</h3>
              <div className="space-y-2 text-xs">
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                  <p className="font-medium">Email Newsletter</p>
                  <p>source=newsletter | medium=email | campaign=monthly_digest</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                  <p className="font-medium">Google Ads</p>
                  <p>source=google | medium=cpc | campaign=brand_campaign</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                  <p className="font-medium">Social Post</p>
                  <p>source=facebook | medium=social | campaign=product_launch</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
