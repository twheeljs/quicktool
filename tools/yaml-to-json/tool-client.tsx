"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:yaml-to-json:v1'

const SAMPLE_YAML = `name: QuickTool
version: 1.0.0
description: A collection of online tools
features:
  - json formatting
  - yaml conversion
  - code generation
settings:
  theme: dark
  language: en
  notifications:
    email: true
    push: false
database:
  host: localhost
  port: 5432
  name: quicktool_db`

export function YamlToJson() {
  const [yaml, setYaml] = useState(SAMPLE_YAML)
  const [indent, setIndent] = useState(2)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setYaml(data.yaml ?? yaml)
        setIndent(data.indent ?? indent)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ yaml, indent }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [yaml, indent])

  const { json, error } = useMemo(() => {
    try {
      const result = parseYaml(yaml)
      return { json: JSON.stringify(result, null, indent), error: null }
    } catch (e: any) {
      return { json: '', error: e.message || 'Invalid YAML' }
    }
  }, [yaml, indent])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(json)
    } catch {}
  }

  const onClear = () => setYaml('')
  const onSample = () => setYaml(SAMPLE_YAML)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onCopy} disabled={!json}>Copy JSON</Button>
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
              { value: '0', label: 'Compact' },
            ]}
            className="w-28"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">YAML Input</label>
          <Textarea
            value={yaml}
            onChange={e => setYaml(e.target.value)}
            placeholder="Enter YAML..."
            className="mt-1 min-h-[400px] font-mono text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium">JSON Output</label>
          {error ? (
            <Card className="mt-1">
              <CardContent className="pt-4">
                <div className="text-red-600 text-sm">{error}</div>
              </CardContent>
            </Card>
          ) : (
            <Textarea
              value={json}
              readOnly
              className="mt-1 min-h-[400px] font-mono text-sm"
            />
          )}
        </div>
      </div>
    </div>
  )
}

// Simple YAML parser
function parseYaml(yaml: string): any {
  const lines = yaml.split('\n')
  const result: any = {}
  const stack: { obj: any; indent: number }[] = [{ obj: result, indent: -1 }]

  let currentKey: string | null = null
  let currentIndent = 0

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]
    const originalLine = line

    // Skip empty lines and comments
    if (line.trim() === '' || line.trim().startsWith('#')) continue

    // Calculate indentation
    const indent = line.search(/\S|$/)
    line = line.trim()

    // Handle stack based on indentation
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop()
    }

    const current = stack[stack.length - 1].obj

    // Check for array item
    if (line.startsWith('- ')) {
      const value = line.slice(2).trim()

      // Find or create array
      if (currentKey && !Array.isArray(current[currentKey])) {
        current[currentKey] = []
      }

      const parent = currentKey ? current[currentKey] : current
      const lastKey = currentKey || Object.keys(current).length.toString()

      if (!Array.isArray(parent)) {
        current[currentKey!] = []
      }

      const parsed = parseValue(value)
      if (typeof parsed === 'object' && parsed !== null) {
        // It's an object in array
        const newObj = parsed
        ;(current[currentKey!] as any[]).push(newObj)
        stack.push({ obj: newObj, indent })
      } else {
        ;(current[currentKey!] as any[]).push(parsed)
      }
      continue
    }

    // Parse key-value pair
    const colonIndex = line.indexOf(':')
    if (colonIndex === -1) {
      // Just a key with null value
      current[line] = null
      continue
    }

    const key = line.slice(0, colonIndex).trim()
    let value = line.slice(colonIndex + 1).trim()

    if (value === '' || value === '|' || value === '>') {
      // Multiline string or object to follow
      currentKey = key
      current[key] = value === '|' || value === '>' ? '' : {}

      if (value !== '|' && value !== '>') {
        stack.push({ obj: current[key], indent })
      } else {
        // Handle multiline strings
        let multilineValue = ''
        let j = i + 1
        while (j < lines.length) {
          const nextLine = lines[j]
          const nextIndent = nextLine.search(/\S|$/)
          if (nextIndent <= indent) break
          multilineValue += nextLine.slice(indent + 2) + '\n'
          j++
        }
        current[key] = multilineValue.trimEnd()
        i = j - 1
      }
    } else {
      currentKey = key
      const parsed = parseValue(value)
      current[key] = parsed

      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        stack.push({ obj: parsed, indent })
      }
    }
  }

  return result
}

function parseValue(value: string): any {
  // Remove quotes
  if ((value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
  }

  // Boolean
  if (value === 'true') return true
  if (value === 'false') return false

  // Null
  if (value === 'null' || value === '~') return null

  // Number
  const num = Number(value)
  if (!isNaN(num)) return num

  // Inline array
  if (value.startsWith('[') && value.endsWith(']')) {
    return value.slice(1, -1).split(',').map(v => parseValue(v.trim()))
  }

  // Inline object
  if (value.startsWith('{') && value.endsWith('}')) {
    const obj: any = {}
    const pairs = value.slice(1, -1).split(',')
    pairs.forEach(pair => {
      const [k, v] = pair.split(':').map(s => s.trim())
      obj[k] = parseValue(v)
    })
    return obj
  }

  return value
}
