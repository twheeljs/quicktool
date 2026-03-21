"use client"
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

interface RedirectStep {
  url: string
  status: number
  statusText: string
  redirected: boolean
  finalUrl?: string
}

export function RedirectChecker() {
  const [url, setUrl] = useState('https://httpbin.org/redirect/3')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RedirectStep[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const checkRedirect = async () => {
    if (!url.trim()) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const steps: RedirectStep[] = []
      let currentUrl = url.startsWith('http') ? url : `https://${url}`
      let redirectCount = 0
      const maxRedirects = 10

      // Note: Due to CORS, we can only check what's accessible from browser
      // This is a simplified check that works with CORS-enabled endpoints
      while (redirectCount < maxRedirects) {
        const controller = new AbortController()
        abortRef.current = controller

        try {
          const startTime = performance.now()
          const response = await fetch(currentUrl, {
            method: 'HEAD',
            redirect: 'manual',
            mode: 'cors',
            signal: controller.signal
          })
          const endTime = performance.now()

          const step: RedirectStep = {
            url: currentUrl,
            status: response.status,
            statusText: response.statusText,
            redirected: response.redirected,
          }
          steps.push(step)

          // Check for redirect status codes
          if ([301, 302, 303, 307, 308].includes(response.status)) {
            const location = response.headers.get('location')
            if (location) {
              // Handle relative URLs
              const nextUrl = new URL(location, currentUrl).href
              currentUrl = nextUrl
              redirectCount++
              continue
            }
          }

          break
        } catch (fetchError: any) {
          // If CORS fails, try a simpler approach
          if (fetchError.name === 'AbortError') {
            throw fetchError
          }

          // For CORS-blocked requests, show what we can
          steps.push({
            url: currentUrl,
            status: 0,
            statusText: 'CORS/Network Error',
            redirected: false,
          })
          break
        }
      }

      setResult(steps)
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to check URL')
      }
    } finally {
      setLoading(false)
      abortRef.current = null
    }
  }

  const onCancel = () => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
  }

  const onClear = () => {
    setUrl('')
    setResult(null)
    setError(null)
  }

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-600 dark:text-green-400'
    if (status >= 300 && status < 400) return 'text-blue-600 dark:text-blue-400'
    if (status >= 400) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const redirectCount = result?.filter(r => [301, 302, 303, 307, 308].includes(r.status)).length || 0
  const finalUrl = result?.[result.length - 1]?.url

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Input
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="Enter URL to check..."
          className="flex-1 min-w-[300px]"
          onKeyDown={e => e.key === 'Enter' && checkRedirect()}
        />
        {loading ? (
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
        ) : (
          <Button variant="outline" onClick={checkRedirect}>Check Redirects</Button>
        )}
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded border text-sm">
          {error}
        </div>
      )}

      {result && result.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-2xl font-bold">{redirectCount}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Redirect Hops</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-2xl font-bold">{result.length}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Steps</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <p className={`text-2xl font-bold ${getStatusColor(result[result.length - 1].status)}`}>
                  {result[result.length - 1].status || 'N/A'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Final Status</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-3">Redirect Chain</h3>
              <div className="space-y-2">
                {result.map((step, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-mono text-sm font-medium ${getStatusColor(step.status)}`}>
                          {step.status || 'ERR'}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{step.statusText}</span>
                      </div>
                      <p className="text-sm font-mono truncate break-all">{step.url}</p>
                    </div>
                    {index < result.length - 1 && (
                      <div className="text-gray-300">|</div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {finalUrl && (
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-medium mb-2">Final URL</h3>
                <p className="font-mono text-sm break-all">{finalUrl}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card>
        <CardContent className="pt-4">
          <h3 className="font-medium mb-2">HTTP Status Codes</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded">
              <span className="font-medium text-green-700 dark:text-green-400">2xx</span>
              <p className="text-gray-600 dark:text-gray-300">Success</p>
            </div>
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
              <span className="font-medium text-blue-700 dark:text-blue-400">301</span>
              <p className="text-gray-600 dark:text-gray-300">Permanent Redirect</p>
            </div>
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
              <span className="font-medium text-blue-700 dark:text-blue-400">302</span>
              <p className="text-gray-600 dark:text-gray-300">Temporary Redirect</p>
            </div>
            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded">
              <span className="font-medium text-red-700 dark:text-red-400">4xx/5xx</span>
              <p className="text-gray-600 dark:text-gray-300">Error</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-4">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <strong>Note:</strong> Due to browser security (CORS), this tool can only check URLs that allow cross-origin requests.
            For comprehensive redirect analysis, use server-side tools or browser developer tools.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
