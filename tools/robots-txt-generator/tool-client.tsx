"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:robots-txt-generator:v1'

interface Rule {
  id: string
  userAgent: string
  paths: { path: string; type: 'allow' | 'disallow' }[]
  crawlDelay?: number
}

const USER_AGENTS = [
  { value: '*', label: 'All Bots (*)' },
  { value: 'Googlebot', label: 'Googlebot' },
  { value: 'Bingbot', label: 'Bingbot' },
  { value: 'Slurp', label: 'Yahoo Slurp' },
  { value: 'DuckDuckBot', label: 'DuckDuckBot' },
  { value: 'Baiduspider', label: 'Baidu Spider' },
  { value: 'YandexBot', label: 'Yandex Bot' },
]

export function RobotsTxtGenerator() {
  const [rules, setRules] = useState<Rule[]>([
    { id: '1', userAgent: '*', paths: [{ path: '/admin/', type: 'disallow' }, { path: '/private/', type: 'disallow' }] }
  ])
  const [sitemapUrl, setSitemapUrl] = useState('https://example.com/sitemap.xml')
  const [newPath, setNewPath] = useState('')
  const [newPathType, setNewPathType] = useState<'allow' | 'disallow'>('disallow')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setRules(data.rules ?? rules)
        setSitemapUrl(data.sitemapUrl ?? sitemapUrl)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ rules, sitemapUrl }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [rules, sitemapUrl])

  const generatedRobotsTxt = useMemo(() => {
    let output = ''
    rules.forEach(rule => {
      output += `User-agent: ${rule.userAgent}\n`
      rule.paths.forEach(p => {
        output += `${p.type === 'allow' ? 'Allow' : 'Disallow'}: ${p.path}\n`
      })
      if (rule.crawlDelay) {
        output += `Crawl-delay: ${rule.crawlDelay}\n`
      }
      output += '\n'
    })
    if (sitemapUrl) {
      output += `Sitemap: ${sitemapUrl}\n`
    }
    return output
  }, [rules, sitemapUrl])

  const addRule = () => {
    setRules([...rules, { id: Date.now().toString(), userAgent: '*', paths: [] }])
  }

  const removeRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id))
  }

  const updateRuleUserAgent = (id: string, userAgent: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, userAgent } : r))
  }

  const addPathToRule = (ruleId: string) => {
    if (!newPath.trim()) return
    setRules(rules.map(r =>
      r.id === ruleId
        ? { ...r, paths: [...r.paths, { path: newPath, type: newPathType }] }
        : r
    ))
    setNewPath('')
  }

  const removePathFromRule = (ruleId: string, pathIndex: number) => {
    setRules(rules.map(r =>
      r.id === ruleId
        ? { ...r, paths: r.paths.filter((_, i) => i !== pathIndex) }
        : r
    ))
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedRobotsTxt)
    } catch {}
  }

  const onClear = () => {
    setRules([{ id: '1', userAgent: '*', paths: [] }])
    setSitemapUrl('')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy}>Copy robots.txt</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={addRule}>Add Rule</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {rules.map((rule, ruleIndex) => (
            <Card key={rule.id}>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">Rule {ruleIndex + 1}</h3>
                  <Button variant="outline" size="sm" onClick={() => removeRule(rule.id)}>Remove</Button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm">User Agent</label>
                    <Select
                      value={rule.userAgent}
                      onValueChange={(v) => updateRuleUserAgent(rule.id, v)}
                      options={USER_AGENTS}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm">Paths</label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        value={newPath}
                        onChange={e => setNewPath(e.target.value)}
                        placeholder="/path/"
                        className="flex-1"
                      />
                      <Select
                        value={newPathType}
                        onValueChange={(v) => setNewPathType(v as 'allow' | 'disallow')}
                        options={[
                          { value: 'allow', label: 'Allow' },
                          { value: 'disallow', label: 'Disallow' }
                        ]}
                        className="w-28"
                      />
                      <Button variant="outline" onClick={() => addPathToRule(rule.id)}>Add</Button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {rule.paths.map((p, i) => (
                      <div key={i} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 p-2 rounded text-sm">
                        <span>
                          <span className={`font-mono ${p.type === 'allow' ? 'text-green-600' : 'text-red-600'}`}>
                            {p.type.toUpperCase()}
                          </span>
                          : {p.path}
                        </span>
                        <Button variant="ghost" size="sm" onClick={() => removePathFromRule(rule.id, i)}>x</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <div>
            <label className="text-sm font-medium">Sitemap URL</label>
            <Input
              value={sitemapUrl}
              onChange={e => setSitemapUrl(e.target.value)}
              placeholder="https://example.com/sitemap.xml"
              className="mt-1"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium">Generated robots.txt</label>
          <Card>
            <CardContent className="pt-4">
              <pre className="font-mono text-sm whitespace-pre-wrap overflow-auto max-h-[500px]">
                {generatedRobotsTxt}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Common Paths</h3>
              <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                <li><code className="bg-gray-100 dark:bg-gray-700 px-1">/admin/</code> - Block admin area</li>
                <li><code className="bg-gray-100 dark:bg-gray-700 px-1">/private/</code> - Block private content</li>
                <li><code className="bg-gray-100 dark:bg-gray-700 px-1">/tmp/</code> - Block temporary files</li>
                <li><code className="bg-gray-100 dark:bg-gray-700 px-1">/*.pdf$</code> - Block all PDF files</li>
                <li><code className="bg-gray-100 dark:bg-gray-700 px-1">/</code> - Block entire site</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
