"use client"
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

export function Sha512Generator() {
  const [input, setInput] = useState('Hello World')
  const [hash, setHash] = useState('')
  const [uppercase, setUppercase] = useState(false)

  useEffect(() => {
    generateHash()
  }, [input, uppercase])

  const generateHash = async () => {
    if (!input) {
      setHash('')
      return
    }

    try {
      const encoder = new TextEncoder()
      const data = encoder.encode(input)
      const hashBuffer = await crypto.subtle.digest('SHA-512', data)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      let hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
      setHash(uppercase ? hashHex.toUpperCase() : hashHex)
    } catch (e) {
      setHash('')
    }
  }

  const onCopy = async () => {
    try { await navigator.clipboard.writeText(hash) } catch {}
  }

  const onClear = () => setInput('')
  const onSample = () => setInput('The quick brown fox jumps over the lazy dog')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onCopy} variant="outline" disabled={!hash}>Copy Hash</Button>
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample</Button>
        <Button
          onClick={() => setUppercase(!uppercase)}
          variant={uppercase ? 'default' : 'outline'}
        >
          {uppercase ? 'UPPERCASE' : 'lowercase'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Input Text</label>
          <Textarea
            className="font-mono min-h-[180px]"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Enter text to hash..."
          />
        </div>
        <Card>
          <CardContent className="pt-4">
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">SHA-512 Hash</label>
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 min-h-[180px] overflow-auto">
              <pre className="font-mono text-sm break-all">{hash || 'Enter text to generate hash'}</pre>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Length: 128 characters (512 bits)</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
