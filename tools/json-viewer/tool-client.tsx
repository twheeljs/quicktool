"use client"
import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const LS_KEY_INPUT = 'toolhub:json-viewer:input'
const LS_KEY_SETTINGS = 'toolhub:json-viewer:settings'

type IndentOption = '2' | '4' | 'tab'
type ViewMode = 'code' | 'tree' | 'table'

interface Settings {
  indent: IndentOption
  sortKeys: boolean
  viewMode: ViewMode
  showLineNumbers: boolean
}

const defaultSettings: Settings = {
  indent: '2',
  sortKeys: false,
  viewMode: 'code',
  showLineNumbers: true
}

function parseJsonSafe(input: string) {
  try {
    return { data: JSON.parse(input), error: null }
  } catch (e: unknown) {
    const msg = e instanceof SyntaxError ? e.message : 'Invalid JSON'
    const posMatch = msg.match(/position\s+(\d+)/i)
    const position = posMatch ? parseInt(posMatch[1], 10) : null
    return { data: null, error: { message: msg, position } }
  }
}

function formatJson(data: unknown, indent: IndentOption, sortKeys: boolean): string {
  const indentStr = indent === 'tab' ? '\t' : parseInt(indent, 10)
  if (sortKeys && typeof data === 'object' && data !== null) {
    return JSON.stringify(sortObjectKeys(data), null, indentStr)
  }
  return JSON.stringify(data, null, indentStr)
}

function sortObjectKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    return obj.map(sortObjectKeys)
  }
  if (obj !== null && typeof obj === 'object') {
    const sorted: Record<string, unknown> = {}
    const keys = Object.keys(obj).sort()
    for (const key of keys) {
      sorted[key] = sortObjectKeys((obj as Record<string, unknown>)[key])
    }
    return sorted
  }
  return obj
}

function getTypeLabel(value: unknown): string {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  return typeof value
}

function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    string: 'text-green-600 dark:text-green-400',
    number: 'text-blue-600 dark:text-blue-400',
    boolean: 'text-purple-600 dark:text-purple-400',
    null: 'text-gray-500 dark:text-gray-400',
    array: 'text-orange-600 dark:text-orange-400',
    object: 'text-teal-600 dark:text-teal-400'
  }
  return colors[type] || 'text-gray-700 dark:text-gray-300'
}

// Syntax Highlighted Code View
function SyntaxHighlightedCode({ code, showLineNumbers }: { code: string; showLineNumbers: boolean }) {
  const lines = code.split('\n')

  const highlightLine = (line: string) => {
    // Tokenize and highlight
    const tokens: React.ReactNode[] = []
    let remaining = line
    let key = 0

    while (remaining.length > 0) {
      // String values
      const stringMatch = remaining.match(/^("(?:[^"\\]|\\.)*")\s*:/)
      if (stringMatch) {
        tokens.push(<span key={key++} className="text-red-600 dark:text-red-400">{stringMatch[1]}</span>)
        remaining = remaining.slice(stringMatch[1].length)
        // Match colon
        const colonMatch = remaining.match(/^(\s*:)/)
        if (colonMatch) {
          tokens.push(<span key={key++}>{colonMatch[1]}</span>)
          remaining = remaining.slice(colonMatch[0].length)
        }
        continue
      }

      // String values (after colon)
      const stringValMatch = remaining.match(/^("(?:[^"\\]|\\.)*")/)
      if (stringValMatch) {
        tokens.push(<span key={key++} className="text-green-600 dark:text-green-400">{stringValMatch[1]}</span>)
        remaining = remaining.slice(stringValMatch[1].length)
        continue
      }

      // Numbers
      const numMatch = remaining.match(/^(-?\d+\.?\d*(?:[eE][+-]?\d+)?)/)
      if (numMatch) {
        tokens.push(<span key={key++} className="text-blue-600 dark:text-blue-400">{numMatch[1]}</span>)
        remaining = remaining.slice(numMatch[1].length)
        continue
      }

      // Booleans and null
      const boolMatch = remaining.match(/^(true|false|null)\b/)
      if (boolMatch) {
        tokens.push(<span key={key++} className="text-purple-600 dark:text-purple-400">{boolMatch[1]}</span>)
        remaining = remaining.slice(boolMatch[1].length)
        continue
      }

      // Brackets and punctuation
      const punctMatch = remaining.match(/^([\[\]{}:,])/)
      if (punctMatch) {
        tokens.push(<span key={key++} className="text-gray-700 dark:text-gray-300">{punctMatch[1]}</span>)
        remaining = remaining.slice(1)
        continue
      }

      // Whitespace
      const wsMatch = remaining.match(/^(\s+)/)
      if (wsMatch) {
        tokens.push(<span key={key++}>{wsMatch[1]}</span>)
        remaining = remaining.slice(wsMatch[1].length)
        continue
      }

      // Any other character
      tokens.push(<span key={key++}>{remaining[0]}</span>)
      remaining = remaining.slice(1)
    }

    return tokens
  }

  const lineNumberWidth = String(lines.length).length * 0.6 + 1

  return (
    <div className="overflow-auto max-h-[400px] font-mono text-sm">
      {lines.map((line, i) => (
        <div key={i} className="flex hover:bg-gray-50 dark:hover:bg-gray-800/50">
          {showLineNumbers && (
            <span
              className="flex-shrink-0 text-right text-gray-400 select-none pr-3 border-r border-gray-200 dark:border-gray-700"
              style={{ width: `${lineNumberWidth}rem`, minWidth: '2rem' }}
            >
              {i + 1}
            </span>
          )}
          <span className="flex-1 pl-3 whitespace-pre">
            {highlightLine(line)}
          </span>
        </div>
      ))}
    </div>
  )
}

// Tree View Component with path copy
function TreeNode({
  name,
  value,
  depth = 0,
  path = '',
  searchQuery,
  onCopyPath
}: {
  name?: string
  value: unknown
  depth?: number
  path?: string
  searchQuery?: string
  onCopyPath: (path: string) => void
}) {
  const [expanded, setExpanded] = useState(depth < 2)
  const type = getTypeLabel(value)
  const isExpandable = type === 'object' || type === 'array'
  const childCount = isExpandable
    ? type === 'array'
      ? (value as unknown[]).length
      : Object.keys(value as object).length
    : 0

  const currentPath = name !== undefined
    ? path ? `${path}.${name}` : name
    : path

  // Check if this node or any child matches search
  const matchesSearch = searchQuery && (
    (name?.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (typeof value === 'string' && value.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (typeof value === 'number' && String(value).includes(searchQuery))
  )

  const renderValue = () => {
    if (type === 'string') {
      const displayVal = String(value)
      const highlighted = searchQuery
        ? highlightMatch(displayVal, searchQuery)
        : <span className={getTypeColor(type)}>"{displayVal}"</span>
      return highlighted
    }
    if (type === 'number') return <span className={getTypeColor(type)}>{String(value)}</span>
    if (type === 'boolean') return <span className={getTypeColor(type)}>{String(value)}</span>
    if (type === 'null') return <span className={getTypeColor(type)}>null</span>
    if (type === 'array') return <span className={getTypeColor(type)}>[{childCount}]</span>
    if (type === 'object') return <span className={getTypeColor(type)}>{'{'}{childCount}{'}'}</span>
    return null
  }

  const highlightMatch = (text: string, query: string) => {
    if (!query) return <span className={getTypeColor(type)}>"{text}"</span>
    const lowerText = text.toLowerCase()
    const lowerQuery = query.toLowerCase()
    const idx = lowerText.indexOf(lowerQuery)
    if (idx === -1) return <span className={getTypeColor(type)}>"{text}"</span>

    return (
      <span>
        <span className={getTypeColor(type)}>"{text.slice(0, idx)}</span>
        <span className="bg-yellow-200 dark:bg-yellow-800">{text.slice(idx, idx + query.length)}</span>
        <span className={getTypeColor(type)}>{text.slice(idx + query.length)}"</span>
      </span>
    )
  }

  return (
    <div className={`font-mono text-sm ${matchesSearch ? 'bg-yellow-50 dark:bg-yellow-900/30' : ''}`}>
      <div
        className={`flex items-center gap-1 py-0.5 px-1 rounded group ${
          isExpandable ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800' : ''
        }`}
        onClick={() => isExpandable && setExpanded(!expanded)}
        style={{ paddingLeft: `${depth * 16 + 4}px` }}
      >
        {isExpandable ? (
          <span className={`inline-block w-4 text-gray-400 transition-transform ${expanded ? 'rotate-90' : ''}`}>
            ▶
          </span>
        ) : (
          <span className="inline-block w-4" />
        )}
        {name !== undefined && (
          <span className="text-red-600 dark:text-red-400">"{name}"</span>
        )}
        {name !== undefined && <span>: </span>}
        {isExpandable ? (
          <>
            <span className="text-gray-700 dark:text-gray-300">{type === 'array' ? '[' : '{'}</span>
            {!expanded && (
              <>
                <span className="text-gray-400">...{childCount} {type === 'array' ? 'items' : 'keys'}</span>
                <span className="text-gray-700 dark:text-gray-300">{type === 'array' ? ']' : '}'}</span>
              </>
            )}
          </>
        ) : (
          renderValue()
        )}
        {currentPath && (
          <button
            className="ml-auto opacity-0 group-hover:opacity-100 text-xs text-gray-400 hover:text-gray-600 px-1"
            onClick={(e) => { e.stopPropagation(); onCopyPath(currentPath) }}
            title="Copy path"
          >
            ⎘
          </button>
        )}
      </div>
      {isExpandable && expanded && (
        <div>
          {type === 'array'
            ? (value as unknown[]).map((item, i) => (
                <TreeNode
                  key={i}
                  name={String(i)}
                  value={item}
                  depth={depth + 1}
                  path={currentPath}
                  searchQuery={searchQuery}
                  onCopyPath={onCopyPath}
                />
              ))
            : Object.entries(value as object).map(([k, v]) => (
                <TreeNode
                  key={k}
                  name={k}
                  value={v}
                  depth={depth + 1}
                  path={currentPath}
                  searchQuery={searchQuery}
                  onCopyPath={onCopyPath}
                />
              ))}
        </div>
      )}
      {isExpandable && expanded && (
        <div style={{ paddingLeft: `${depth * 16 + 20}px` }} className="text-gray-700 dark:text-gray-300">
          {type === 'array' ? ']' : '}'}
        </div>
      )}
    </div>
  )
}

function TreeView({
  data,
  searchQuery,
  onCopyPath,
  onExpandAll,
  onCollapseAll
}: {
  data: unknown
  searchQuery?: string
  onCopyPath: (path: string) => void
  onExpandAll: () => void
  onCollapseAll: () => void
}) {
  return (
    <div>
      <div className="flex gap-2 mb-2 text-xs">
        <button onClick={onExpandAll} className="text-gray-500 hover:text-gray-700 underline">Expand all</button>
        <button onClick={onCollapseAll} className="text-gray-500 hover:text-gray-700 underline">Collapse all</button>
      </div>
      <div className="overflow-auto max-h-[360px]">
        <TreeNode value={data} onCopyPath={onCopyPath} searchQuery={searchQuery} />
      </div>
    </div>
  )
}

// Table View Component
function TableView({ data, searchQuery }: { data: unknown; searchQuery?: string }) {
  if (!Array.isArray(data)) {
    return (
      <div className="text-sm text-gray-500 p-4">
        Table view is only available for JSON arrays of objects.
      </div>
    )
  }

  if (data.length === 0) {
    return <div className="text-sm text-gray-500 p-4">Empty array</div>
  }

  // Filter data by search query
  const filteredData = useMemo(() => {
    if (!searchQuery) return data
    const query = searchQuery.toLowerCase()
    return data.filter(item => {
      if (item && typeof item === 'object') {
        return Object.values(item).some(v =>
          String(v).toLowerCase().includes(query)
        )
      }
      return false
    })
  }, [data, searchQuery])

  // Get all unique keys from all objects
  const allKeys = useMemo(() => {
    const keys = new Set<string>()
    data.forEach(item => {
      if (item && typeof item === 'object') {
        Object.keys(item).forEach(k => keys.add(k))
      }
    })
    return Array.from(keys)
  }, [data])

  if (!data.every(item => item && typeof item === 'object' && !Array.isArray(item))) {
    return (
      <div className="text-sm text-gray-500 p-4">
        Table view requires an array of objects (not nested arrays or primitives).
      </div>
    )
  }

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text
    const lowerText = text.toLowerCase()
    const lowerQuery = query.toLowerCase()
    const idx = lowerText.indexOf(lowerQuery)
    if (idx === -1) return text

    return (
      <>
        {text.slice(0, idx)}
        <span className="bg-yellow-200 dark:bg-yellow-800">{text.slice(idx, idx + query.length)}</span>
        {text.slice(idx + query.length)}
      </>
    )
  }

  return (
    <div className="overflow-auto max-h-[400px]">
      {searchQuery && filteredData.length !== data.length && (
        <div className="text-xs text-gray-500 p-2 bg-gray-50 dark:bg-gray-800">
          Showing {filteredData.length} of {data.length} rows
        </div>
      )}
      <table className="w-full text-sm border-collapse">
        <thead className="sticky top-0 bg-gray-50 dark:bg-gray-800 z-10">
          <tr>
            <th className="border px-2 py-1 text-left font-medium text-gray-500 w-12">#</th>
            {allKeys.map(key => (
              <th key={key} className="border px-2 py-1 text-left font-medium text-gray-500">
                {searchQuery && key.toLowerCase().includes(searchQuery.toLowerCase()) ? (
                  <span>
                    {highlightMatch(key, searchQuery)}
                  </span>
                ) : key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, i) => (
            <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="border px-2 py-1 text-gray-400">{i + 1}</td>
              {allKeys.map(key => (
                <td key={key} className="border px-2 py-1">
                  <CellValue value={(item as Record<string, unknown>)[key]} searchQuery={searchQuery} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CellValue({ value, searchQuery }: { value: unknown; searchQuery?: string }) {
  const type = getTypeLabel(value)
  if (value === null || value === undefined) {
    return <span className="text-gray-400 italic">null</span>
  }
  if (typeof value === 'object') {
    return <span className="text-gray-500 text-xs">{type}</span>
  }
  if (typeof value === 'string') {
    const display = value.length > 50 ? value.slice(0, 50) + '...' : value
    return (
      <span className={getTypeColor(type)}>
        "{searchQuery ? highlightMatch(display, searchQuery) : display}"
      </span>
    )
  }
  return <span className={getTypeColor(type)}>{String(value)}</span>
}

function highlightMatch(text: string, query: string) {
  if (!query) return text
  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()
  const idx = lowerText.indexOf(lowerQuery)
  if (idx === -1) return text

  return (
    <>
      {text.slice(0, idx)}
      <span className="bg-yellow-200 dark:bg-yellow-800">{text.slice(idx, idx + query.length)}</span>
      {text.slice(idx + query.length)}
    </>
  )
}

export function JsonViewer() {
  const [input, setInput] = useState('')
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [activeTab, setActiveTab] = useState<'input' | 'output'>('input')
  const [copied, setCopied] = useState(false)
  const [copiedPath, setCopiedPath] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [treeExpanded, setTreeExpanded] = useState<Record<string, boolean>>({})
  const saveTimer = useRef<number | null>(null)
  const debounceTimer = useRef<number | null>(null)
  const [debouncedInput, setDebouncedInput] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Load persisted input and settings
  useEffect(() => {
    try {
      const savedInput = localStorage.getItem(LS_KEY_INPUT)
      if (savedInput) setInput(savedInput)
      const savedSettings = localStorage.getItem(LS_KEY_SETTINGS)
      if (savedSettings) {
        try {
          const parsed = JSON.parse(savedSettings)
          setSettings({ ...defaultSettings, ...parsed })
        } catch {}
      }
    } catch {}
  }, [])

  // Debounced persist input
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try { localStorage.setItem(LS_KEY_INPUT, input) } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [input])

  // Persist settings
  useEffect(() => {
    try { localStorage.setItem(LS_KEY_SETTINGS, JSON.stringify(settings)) } catch {}
  }, [settings])

  // Debounce input for large content
  useEffect(() => {
    if (debounceTimer.current) window.clearTimeout(debounceTimer.current)
    const delay = input.length > 10000 ? 150 : 50
    debounceTimer.current = window.setTimeout(() => {
      setDebouncedInput(input)
    }, delay)
    return () => { if (debounceTimer.current) window.clearTimeout(debounceTimer.current) }
  }, [input])

  const parsed = useMemo(() => parseJsonSafe(debouncedInput), [debouncedInput])

  const pretty = useMemo(() => {
    if (parsed.data === null) return ''
    return formatJson(parsed.data, settings.indent, settings.sortKeys)
  }, [parsed.data, settings.indent, settings.sortKeys])

  const outputSize = useMemo(() => {
    if (!pretty) return 0
    return new Blob([pretty]).size
  }, [pretty])

  const onClear = () => {
    setInput('')
    setCopied(false)
    setSearchQuery('')
  }

  const onSample = () => {
    setInput(`{
  "name": "QuickTool",
  "version": "1.0.0",
  "description": "A collection of developer tools",
  "tools": [
    {
      "name": "JSON Viewer",
      "category": "json",
      "features": ["pretty-print", "validate", "sort-keys", "tree-view", "table-view"]
    },
    {
      "name": "Base64 Decoder",
      "category": "encoding",
      "features": ["decode", "encode"]
    }
  ],
  "stats": {
    "totalTools": 60,
    "categories": 10,
    "activeUsers": 1500
  }
}`)
    setCopied(false)
  }

  const onMinify = () => {
    if (parsed.data !== null) {
      setInput(JSON.stringify(parsed.data))
    }
  }

  const onCopy = async () => {
    if (!pretty) return
    try {
      await navigator.clipboard.writeText(pretty)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const onDownload = () => {
    if (!pretty) return
    const blob = new Blob([pretty], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'formatted.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const onFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result
      if (typeof content === 'string') {
        setInput(content)
        setCopied(false)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }, [])

  const onCopyPath = useCallback((path: string) => {
    navigator.clipboard.writeText(path)
    setCopiedPath(path)
    setTimeout(() => setCopiedPath(null), 2000)
  }, [])

  const onExpandAll = useCallback(() => {
    // Force re-render with all expanded
    setTreeExpanded({})
  }, [])

  const onCollapseAll = useCallback(() => {
    setTreeExpanded({})
  }, [])

  const isEmpty = !input.trim()
  const hasError = parsed.error !== null

  // Error context - show character near error position
  const errorContext = useMemo(() => {
    if (!parsed.error?.position) return null
    const pos = parsed.error.position
    const start = Math.max(0, pos - 20)
    const end = Math.min(input.length, pos + 20)
    const snippet = input.slice(start, end)
    const relativePos = pos - start
    return { snippet, position: relativePos }
  }, [parsed.error, input])

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!pretty}>
          {copied ? 'Copied!' : 'Copy'}
        </Button>
        <Button onClick={onDownload} variant="outline" disabled={!pretty}>
          Download
        </Button>
        <Button onClick={onMinify} variant="outline" disabled={hasError || isEmpty}>
          Minify
        </Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
        <Button
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
        >
          Upload File
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={onFileUpload}
          className="hidden"
        />
      </div>

      {/* Settings */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        {/* View Mode Tabs */}
        <div className="flex border rounded-md overflow-hidden">
          {(['code', 'tree', 'table'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              className={`px-3 py-1 text-xs font-medium transition-colors ${
                settings.viewMode === mode
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                  : 'bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
              onClick={() => setSettings(s => ({ ...s, viewMode: mode }))}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="indent-select">Indent:</label>
          <Select
            value={settings.indent}
            onValueChange={(v) => setSettings(s => ({ ...s, indent: v as IndentOption }))}
            options={[
              { value: '2', label: '2 spaces' },
              { value: '4', label: '4 spaces' },
              { value: 'tab', label: 'Tab' }
            ]}
            aria-label="Indentation size"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={settings.sortKeys}
            onChange={(e) => setSettings(s => ({ ...s, sortKeys: e.target.checked }))}
          />
          Sort keys
        </label>
        {settings.viewMode === 'code' && (
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={settings.showLineNumbers}
              onChange={(e) => setSettings(s => ({ ...s, showLineNumbers: e.target.checked }))}
            />
            Line numbers
          </label>
        )}
      </div>

      {/* Search */}
      {!isEmpty && !hasError && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search in JSON..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1 text-sm border rounded-md w-48 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:bg-gray-800 dark:border-gray-600"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              Clear
            </button>
          )}
          {copiedPath && (
            <span className="text-xs text-green-600 ml-auto">
              Copied: {copiedPath}
            </span>
          )}
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden border-b">
        <button
          className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'input' ? 'border-current' : 'border-transparent text-gray-500'
          }`}
          onClick={() => setActiveTab('input')}
        >
          Input
        </button>
        <button
          className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'output' ? 'border-current' : 'border-transparent text-gray-500'
          }`}
          onClick={() => setActiveTab('output')}
        >
          Output
        </button>
      </div>

      {/* Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input Panel */}
        <div className={activeTab === 'input' ? 'block' : 'hidden md:block'}>
          <Textarea
            className="font-mono min-h-[280px] text-sm"
            value={input}
            onChange={(e) => { setInput(e.target.value); setCopied(false) }}
            aria-label="JSON input"
            placeholder="Paste your JSON here or upload a file..."
            spellCheck={false}
          />
        </div>

        {/* Output Panel */}
        <div className={activeTab === 'output' ? 'block' : 'hidden md:block'}>
          <Card className="min-h-[280px]">
            <CardContent className="p-4 h-full">
              {isEmpty ? (
                <div className="flex flex-col items-center justify-center h-[240px] text-gray-400">
                  <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm">Paste JSON to format</p>
                  <p className="text-xs mt-1">or click "Upload File"</p>
                </div>
              ) : hasError ? (
                <div className="space-y-2">
                  <div role="alert" className="border rounded p-3 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-200">
                    <p className="font-medium">Invalid JSON</p>
                    <p className="text-sm mt-1">{parsed.error?.message}</p>
                    {errorContext && (
                      <div className="mt-2 pt-2 border-t border-red-200 dark:border-red-800">
                        <p className="text-xs mb-1">Near error:</p>
                        <pre className="text-xs bg-red-100 dark:bg-red-900 p-2 rounded overflow-auto">
                          {errorContext.snippet.slice(0, errorContext.position)}
                          <span className="bg-red-300 dark:bg-red-700">{'\u2588'}</span>
                          {errorContext.snippet.slice(errorContext.position + 1)}
                        </pre>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    <p>Common fixes:</p>
                    <ul className="list-disc pl-4 mt-1 space-y-1">
                      <li>Ensure all keys are in double quotes</li>
                      <li>Remove trailing commas before closing brackets</li>
                      <li>Check for mismatched brackets or braces</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <>
                  {settings.viewMode === 'code' && (
                    <SyntaxHighlightedCode code={pretty} showLineNumbers={settings.showLineNumbers} />
                  )}
                  {settings.viewMode === 'tree' && (
                    <TreeView
                      data={parsed.data}
                      searchQuery={searchQuery}
                      onCopyPath={onCopyPath}
                      onExpandAll={onExpandAll}
                      onCollapseAll={onCollapseAll}
                    />
                  )}
                  {settings.viewMode === 'table' && (
                    <TableView data={parsed.data} searchQuery={searchQuery} />
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Status bar */}
      {!isEmpty && !hasError && parsed.data !== null && (
        <div className="text-xs text-gray-500 flex justify-between">
          <span>
            Size: {outputSize.toLocaleString()} bytes |{' '}
            {Array.isArray(parsed.data) ? `Array[${parsed.data.length}]` : typeof parsed.data === 'object' ? 'Object' : typeof parsed.data}
          </span>
          {settings.viewMode === 'code' && (
            <span>{pretty.split('\n').length} lines</span>
          )}
        </div>
      )}
    </div>
  )
}
