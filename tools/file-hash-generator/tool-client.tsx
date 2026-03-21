"use client"
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface HashResult {
  algorithm: string
  hash: string
}

export function FileHashGenerator() {
  const [file, setFile] = useState<File | null>(null)
  const [hashes, setHashes] = useState<HashResult[]>([])
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setLoading(true)
    setHashes([])

    try {
      const buffer = await selectedFile.arrayBuffer()
      const algorithms = ['SHA-1', 'SHA-256', 'SHA-512']
      const results: HashResult[] = []

      for (const alg of algorithms) {
        const hashBuffer = await crypto.subtle.digest(alg, buffer)
        const hashArray = Array.from(new Uint8Array(hashBuffer))
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
        results.push({ algorithm: alg, hash: hashHex })
      }

      setHashes(results)
    } catch (err) {
      console.error('Hash generation failed:', err)
    }

    setLoading(false)
  }

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash)
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
        onClick={() => fileInputRef.current?.click()}
      >
        <p className="text-gray-600 dark:text-gray-300">
          {file ? `Selected: ${file.name}` : 'Click or drag file here to compute hashes'}
        </p>
        <p className="text-sm text-gray-400 mt-1">
          {file ? `${(file.size / 1024).toFixed(2)} KB` : 'Any file type supported'}
        </p>
      </div>

      {loading && (
        <div className="text-center py-4">
          <p className="text-gray-600 dark:text-gray-300">Computing hashes...</p>
        </div>
      )}

      {hashes.length > 0 && (
        <Card>
          <CardContent className="pt-4 space-y-3">
            {hashes.map(({ algorithm, hash }) => (
              <div key={algorithm} className="flex items-start justify-between gap-4 bg-gray-50 dark:bg-gray-800 p-3 rounded">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-600 dark:text-gray-300">{algorithm}</p>
                  <p className="font-mono text-sm break-all">{hash}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => copyHash(hash)}>
                  Copy
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
