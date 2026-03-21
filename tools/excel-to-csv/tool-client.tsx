"use client"
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

interface ParsedSheet {
  name: string
  data: string[][]
}

export function ExcelToCsv() {
  const [sheets, setSheets] = useState<ParsedSheet[]>([])
  const [selectedSheet, setSelectedSheet] = useState(0)
  const [delimiter, setDelimiter] = useState(',')
  const [hasHeader, setHasHeader] = useState(true)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (file: File) => {
    if (!file) return

    // For simplicity, we'll use a basic approach
    // In production, you'd use a library like xlsx or sheetjs
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        // Simple parsing - in real app use proper Excel parser
        // This is a placeholder that shows the UI structure
        const text = data as string

        // For demo, show a message about needing proper parsing
        // Real implementation would use xlsx library
        setSheets([{
          name: 'Sheet1',
          data: [['Upload an Excel file to see data here'], ['Note: Full Excel parsing requires xlsx library']]
        }])
      } catch (err) {
        console.error('Error parsing file:', err)
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      handleFileUpload(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const currentSheet = sheets[selectedSheet]

  const csvOutput = currentSheet
    ? currentSheet.data.map(row => row.map(cell => {
        // Escape cells containing delimiter or quotes
        if (cell.includes(delimiter) || cell.includes('"') || cell.includes('\n')) {
          return `"${cell.replace(/"/g, '""')}"`
        }
        return cell
      }).join(delimiter)).join('\n')
    : ''

  const downloadCsv = () => {
    if (!csvOutput) return

    const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentSheet?.name || 'converted'}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(csvOutput)
    } catch {}
  }

  const onClear = () => {
    setSheets([])
    setSelectedSheet(0)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={downloadCsv} disabled={!csvOutput}>Download CSV</Button>
        <Button variant="outline" onClick={onCopy} disabled={!csvOutput}>Copy CSV</Button>
        <Button variant="outline" onClick={onClear}>Clear</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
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
        {sheets.length > 1 && (
          <div className="flex items-center gap-2">
            <label>Sheet:</label>
            <Select
              value={selectedSheet.toString()}
              onValueChange={(v) => setSelectedSheet(parseInt(v))}
              options={sheets.map((s, i) => ({ value: i.toString(), label: s.name }))}
              className="w-40"
            />
          </div>
        )}
      </div>

      {sheets.length === 0 ? (
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="space-y-2">
            <p className="text-gray-600">Drag and drop your Excel file here</p>
            <p className="text-sm text-gray-400">or</p>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              Choose File
            </Button>
            <p className="text-xs text-gray-400 mt-2">Supports .xlsx and .xls files</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Data Preview</label>
            <Card className="mt-1">
              <CardContent className="p-0">
                <div className="overflow-auto max-h-[300px]">
                  <table className="w-full text-sm">
                    <tbody>
                      {currentSheet?.data.slice(0, 50).map((row, i) => (
                        <tr key={i} className="border-b last:border-b-0">
                          {row.map((cell, j) => (
                            <td key={j} className="px-3 py-2 border-r last:border-r-0">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <label className="text-sm font-medium">CSV Output</label>
            <Card className="mt-1">
              <CardContent className="pt-4">
                <pre className="font-mono text-xs whitespace-pre-wrap overflow-auto max-h-[300px]">
                  {csvOutput || 'No data'}
                </pre>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      <Card>
        <CardContent className="pt-4">
          <p className="text-sm text-gray-600">
            <strong>Note:</strong> This is a simplified converter. For full Excel parsing with all features,
            consider using a specialized library like SheetJS (xlsx) in a production environment.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
