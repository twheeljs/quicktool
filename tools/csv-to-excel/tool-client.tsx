"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const LS_KEY = 'toolhub:csv-to-excel:v1'

const SAMPLE_CSV = `Name,Email,Department,Salary
John Doe,john@example.com,Engineering,75000
Jane Smith,jane@example.com,Marketing,65000
Bob Wilson,bob@example.com,Sales,60000
Alice Brown,alice@example.com,Engineering,80000`

export function CsvToExcel() {
  const [csvData, setCsvData] = useState(SAMPLE_CSV)
  const [delimiter, setDelimiter] = useState(',')
  const [hasHeader, setHasHeader] = useState(true)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setCsvData(data.csvData ?? csvData)
        setDelimiter(data.delimiter ?? delimiter)
        setHasHeader(data.hasHeader ?? hasHeader)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ csvData, delimiter, hasHeader }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [csvData, delimiter, hasHeader])

  const parsedData = useMemo(() => {
    if (!csvData.trim()) return { headers: [], rows: [] }

    const lines = csvData.trim().split('\n')
    if (lines.length === 0) return { headers: [], rows: [] }

    const parseRow = (line: string) => {
      const result: string[] = []
      let current = ''
      let inQuotes = false

      for (let i = 0; i < line.length; i++) {
        const char = line[i]
        if (char === '"') {
          inQuotes = !inQuotes
        } else if (char === delimiter && !inQuotes) {
          result.push(current.trim())
          current = ''
        } else {
          current += char
        }
      }
      result.push(current.trim())
      return result
    }

    if (hasHeader) {
      const headers = parseRow(lines[0])
      const rows = lines.slice(1).map(parseRow)
      return { headers, rows }
    } else {
      const firstRow = parseRow(lines[0])
      const headers = firstRow.map((_, i) => `Column ${i + 1}`)
      const rows = lines.map(parseRow)
      return { headers, rows }
    }
  }, [csvData, delimiter, hasHeader])

  const downloadExcel = () => {
    // Generate a simple HTML table that Excel can open
    let html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">'
    html += '<head><meta charset="utf-8"></head><body>'
    html += '<table border="1">'

    if (parsedData.headers.length > 0) {
      html += '<tr>'
      parsedData.headers.forEach(h => {
        html += `<th style="background-color: #f0f0f0; font-weight: bold;">${escapeHtml(h)}</th>`
      })
      html += '</tr>'
    }

    parsedData.rows.forEach(row => {
      html += '<tr>'
      row.forEach(cell => {
        html += `<td>${escapeHtml(cell)}</td>`
      })
      html += '</tr>'
    })

    html += '</table></body></html>'

    const blob = new Blob([html], { type: 'application/vnd.ms-excel' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'converted.xls'
    a.click()
    URL.revokeObjectURL(url)
  }

  const escapeHtml = (str: string) => {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  const onClear = () => setCsvData('')
  const onSample = () => setCsvData(SAMPLE_CSV)

  const rowCount = parsedData.rows.length
  const colCount = parsedData.headers.length || (parsedData.rows[0]?.length || 0)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={downloadExcel} disabled={!csvData.trim()}>Download Excel</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <Button variant="outline" onClick={onSample}>Sample</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <label>Delimiter:</label>
          <Select
            value={delimiter}
            onValueChange={setDelimiter}
            options={[
              { value: ',', label: 'Comma (,)' },
              { value: '\t', label: 'Tab' },
              { value: ';', label: 'Semicolon (;)' },
              { value: '|', label: 'Pipe (|)' },
            ]}
            className="w-40"
          />
        </div>
        <label className="flex items-center gap-2">
          <Checkbox checked={hasHeader} onCheckedChange={(checked) => setHasHeader(!!checked)} />
          First row contains headers
        </label>
        <div className="text-gray-500 dark:text-gray-400">
          {rowCount} rows x {colCount} columns
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">CSV Input</label>
          <Textarea
            value={csvData}
            onChange={e => setCsvData(e.target.value)}
            placeholder="Paste CSV data here..."
            className="mt-1 min-h-[300px] font-mono text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Preview</label>
          <Card className="mt-1">
            <CardContent className="p-0">
              <div className="overflow-auto max-h-[300px]">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-gray-50 dark:bg-gray-800">
                    <tr>
                      {parsedData.headers.map((h, i) => (
                        <th key={i} className="px-3 py-2 text-left font-medium border-b">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parsedData.rows.slice(0, 100).map((row, i) => (
                      <tr key={i} className="border-b last:border-b-0">
                        {row.map((cell, j) => (
                          <td key={j} className="px-3 py-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {parsedData.rows.length > 100 && (
                  <p className="p-2 text-center text-gray-500 dark:text-gray-400 text-xs">
                    Showing first 100 rows of {parsedData.rows.length}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
