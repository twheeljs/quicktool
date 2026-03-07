"use client"
import { useState } from 'react'

export function JsonViewer() {
  const [input, setInput] = useState('{"hello":"world"}')
  let pretty = ''
  try { pretty = JSON.stringify(JSON.parse(input), null, 2) } catch { pretty = 'Invalid JSON' }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <textarea
        className="border rounded p-2 font-mono min-h-[220px]"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="JSON input"
      />
      <pre className="border rounded p-2 bg-gray-50 overflow-auto min-h-[220px] whitespace-pre-wrap">
        {pretty}
      </pre>
    </div>
  )
}

