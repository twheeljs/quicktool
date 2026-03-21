"use client"
import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export function HashCompare() {
  const [hash1, setHash1] = useState('')
  const [hash2, setHash2] = useState('')

  const comparison = useMemo(() => {
    const h1 = hash1.trim().toLowerCase()
    const h2 = hash2.trim().toLowerCase()

    if (!h1 || !h2) {
      return { match: null, message: 'Enter both hashes to compare' }
    }

    if (h1 === h2) {
      return { match: true, message: '✓ HASHES MATCH' }
    }

    // Find differences
    let diffCount = 0
    const maxLen = Math.max(h1.length, h2.length)
    for (let i = 0; i < maxLen; i++) {
      if (h1[i] !== h2[i]) diffCount++
    }

    return {
      match: false,
      message: `✗ HASHES DO NOT MATCH (${diffCount} character${diffCount !== 1 ? 's' : ''} different)`
    }
  }, [hash1, hash2])

  const onClear = () => {
    setHash1('')
    setHash2('')
  }

  const onSample = () => {
    setHash1('a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e')
    setHash2('a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e')
  }

  const onSampleMismatch = () => {
    setHash1('a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e')
    setHash2('a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146f')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button onClick={onClear} variant="outline">Clear</Button>
        <Button onClick={onSample} variant="outline">Sample Match</Button>
        <Button onClick={onSampleMismatch} variant="outline">Sample Mismatch</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4">
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Hash 1</label>
            <Input
              className="font-mono"
              value={hash1}
              onChange={e => setHash1(e.target.value)}
              placeholder="Paste first hash..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Hash 2</label>
            <Input
              className="font-mono"
              value={hash2}
              onChange={e => setHash2(e.target.value)}
              placeholder="Paste second hash..."
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-4">
          <div className={`text-center py-4 rounded ${
            comparison.match === null ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300' :
            comparison.match ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
          }`}>
            <p className="text-lg font-semibold">{comparison.message}</p>
          </div>

          {comparison.match === false && hash1 && hash2 && (
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Hash 1 (normalized)</label>
                <p className="font-mono text-sm break-all bg-gray-50 dark:bg-gray-800 p-2 rounded">{hash1.trim().toLowerCase()}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Hash 2 (normalized)</label>
                <p className="font-mono text-sm break-all bg-gray-50 dark:bg-gray-800 p-2 rounded">{hash2.trim().toLowerCase()}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
