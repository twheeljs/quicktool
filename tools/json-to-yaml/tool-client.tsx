"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:json-to-yaml:v1'

const SAMPLE_JSON = `{
  "name": "QuickTool",
  "version": "1.0.0",
  "description": "A collection of online tools",
  "features": [
    "json formatting",
    "yaml conversion",
    "code generation"
  ],
  "settings": {
    "theme": "dark",
    "language": "en",
    "notifications": {
      "email": true,
      "push": false
    }
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "quicktool_db"
  }
}`

export function JsonToYaml() {
  const [json, setJson] = useState(SAMPLE_JSON)
  const [indent, setIndent] = useState(2)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setJson(data.json ?? json)
        setIndent(data.indent ?? indent)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ json, indent }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [json, indent])

  const { yaml, error } = useMemo(() => {
    try {
      const parsed = JSON.parse(json)
      return { yaml: jsonToYaml(parsed, indent), error: null }
    } catch (e: any) {
      return { yaml: '', error: e.message || 'Invalid JSON' }
    }
  }, [json, indent])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(yaml)
    } catch {}
  }

  const onClear = () => setJson('')
  const onSample = () => setJson(SAMPLE_JSON)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!yaml}>Copy YAML</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
        <div className="flex items-center gap-2 ml-auto">
          <label>Indent:</label>
          <Select
            value={indent.toString()}
            onValueChange={(v) => setIndent(parseInt(v))}
            options={[
              { value: '2', label: '2 spaces' },
              { value: '4', label: '4 spaces' },
            ]}
            className="w-28"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">JSON Input</label>
          <Textarea
            value={json}
            onChange={e => setJson(e.target.value)}
            placeholder="Enter JSON..."
            className="mt-1 min-h-[400px] font-mono text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium">YAML Output</label>
          {error ? (
            <Card className="mt-1">
              <CardContent className="pt-4">
                <div className="text-red-600 text-sm">{error}</div>
              </CardContent>
            </Card>
          ) : (
            <Textarea
              value={yaml}
              readOnly
              className="mt-1 min-h-[400px] font-mono text-sm"
            />
          )}
        </div>
      </div>
    </div>
  )
}

// Convert JSON to YAML
function jsonToYaml(obj: any, indent: number = 2, depth: number = 0): string {
  const space = ' '.repeat(depth * indent)

  if (obj === null) {
    return 'null'
  }

  if (typeof obj === 'boolean') {
    return obj ? 'true' : 'false'
  }

  if (typeof obj === 'number') {
    return obj.toString()
  }

  if (typeof obj === 'string') {
    // Check if string needs quotes
    if (obj.includes('\n') || obj.includes(':') || obj.includes('#') ||
        obj.startsWith(' ') || obj.endsWith(' ') ||
        obj === 'true' || obj === 'false' || obj === 'null' ||
        !isNaN(Number(obj))) {
      // Use literal block for multiline strings
      if (obj.includes('\n')) {
        const lines = obj.split('\n')
        return '|\n' + lines.map(l => space + ' '.repeat(indent) + l).join('\n')
      }
      return `"${obj.replace(/"/g, '\\"')}"`
    }
    return obj
  }

  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]'
    return obj.map(item => {
      const itemYaml = jsonToYaml(item, indent, depth + 1)
      if (typeof item === 'object' && item !== null) {
        const firstLine = itemYaml.split('\n')[0]
        const restLines = itemYaml.split('\n').slice(1)
        if (restLines.length > 0) {
          return '- ' + firstLine + '\n' + restLines.map(l => space + ' '.repeat(indent) + l).join('\n')
        }
        return '- ' + firstLine
      }
      return '- ' + itemYaml
    }).join('\n' + space)
  }

  if (typeof obj === 'object') {
    const keys = Object.keys(obj)
    if (keys.length === 0) return '{}'

    return keys.map(key => {
      const value = obj[key]
      const keyStr = key.includes(':') || key.includes('#') ? `"${key}"` : key

      if (value === null) {
        return keyStr + ': null'
      }

      if (typeof value === 'object' && value !== null) {
        const valueYaml = jsonToYaml(value, indent, depth + 1)
        if (Array.isArray(value)) {
          if (value.length === 0) {
            return keyStr + ': []'
          }
          return keyStr + ':\n' + space + ' '.repeat(indent) + valueYaml.split('\n').join('\n' + space + ' '.repeat(indent))
        }
        if (Object.keys(value).length === 0) {
          return keyStr + ': {}'
        }
        return keyStr + ':\n' + space + ' '.repeat(indent) + valueYaml.split('\n').join('\n' + space + ' '.repeat(indent))
      }

      return keyStr + ': ' + jsonToYaml(value, indent, depth + 1)
    }).join('\n' + space)
  }

  return String(obj)
}
