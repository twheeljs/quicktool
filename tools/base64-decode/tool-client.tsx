"use client"
import { useState } from 'react'

export function Base64Decode() {
  const [input, setInput] = useState('SGVsbG8gV29ybGQh')
  let output = ''
  try { output = atob(input) } catch { output = 'Invalid Base64' }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <textarea
        className="border rounded p-2 font-mono min-h-[140px]"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Base64 input"
      />
      <pre className="border rounded p-2 bg-gray-50 overflow-auto min-h-[140px] whitespace-pre-wrap">{output}</pre>
    </div>
  )
}

