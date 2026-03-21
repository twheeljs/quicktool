"use client"
import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

export function ChecksumGenerator() {
  const [input, setInput] = useState('Hello World')
  const [algorithm, setAlgorithm] = useState<'crc32' | 'adler32' | 'sum8'>('crc32')

  const checksum = useMemo(() => {
    if (!input) return ''

    const data = new TextEncoder().encode(input)

    switch (algorithm) {
      case 'crc32': {
        let crc = 0xffffffff
        const table: number[] = []
        for (let i = 0; i < 256; i++) {
          let c = i
          for (let j = 0; j < 8; j++) {
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
          }
          table[i] = c
        }
        for (let i = 0; i < data.length; i++) {
          crc = table[(crc ^ data[i]) & 0xff] ^ (crc >>> 8)
        }
        return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0')
      }
      case 'adler32': {
        let a = 1, b = 0
        for (let i = 0; i < data.length; i++) {
          a = (a + data[i]) % 65521
          b = (b + a) % 65521
        }
        return ((b << 16) | a).toString(16).padStart(8, '0')
      }
      case 'sum8': {
        let sum = 0
        for (let i = 0; i < data.length; i++) {
          sum = (sum + data[i]) & 0xff
        }
        return sum.toString(16).padStart(2, '0')
      }
      default:
        return ''
    }
  }, [input, algorithm])

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['crc32', 'adler32', 'sum8'].map(alg => (
          <Button
            key={alg}
            size="sm"
            variant={algorithm === alg ? 'default' : 'outline'}
            onClick={() => setAlgorithm(alg as typeof algorithm)}
          >
            {alg.toUpperCase()}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Input Data</label>
          <Textarea
            className="min-h-[150px]"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Enter data..."
          />
        </div>
        <Card>
          <CardContent className="pt-4">
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Checksum</label>
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 min-h-[150px] flex items-center">
              <pre className="font-mono text-lg">{checksum || 'Enter data to generate checksum'}</pre>
            </div>
            <Button
              onClick={() => navigator.clipboard.writeText(checksum)}
              disabled={!checksum}
              variant="outline"
              className="mt-3 w-full"
            >
              Copy Checksum
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
