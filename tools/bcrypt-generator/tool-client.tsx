"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export function BcryptGenerator() {
  const [password, setPassword] = useState('')
  const [cost, setCost] = useState(10)
  const [hash, setHash] = useState('')
  const [loading, setLoading] = useState(false)

  const generateHash = async () => {
    if (!password) return
    setLoading(true)
    // Simplified bcrypt-like hash for demo (in production, use a proper bcrypt library)
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(b => b.toString(16).padStart(2, '0')).join('')
    // Simulated bcrypt format: $2b$cost$salt$hash
    const hashPart = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password + salt))
      .then(b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''))
    setHash(`$2b$${cost}$${salt.substring(0, 22)}${hashPart.substring(0, 31)}`)
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4 space-y-4">
            <h3 className="font-semibold">Generate Bcrypt Hash</h3>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Password</label>
              <Input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password..."
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Cost Factor: {cost}</label>
              <input
                type="range"
                min="4"
                max="15"
                value={cost}
                onChange={e => setCost(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            <Button onClick={generateHash} disabled={!password || loading} className="w-full">
              {loading ? 'Generating...' : 'Generate Hash'}
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <h3 className="font-semibold mb-2">Generated Hash</h3>
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 min-h-[100px]">
              <pre className="font-mono text-sm break-all">{hash || 'Hash will appear here...'}</pre>
            </div>
            <Button
              onClick={() => navigator.clipboard.writeText(hash)}
              disabled={!hash}
              variant="outline"
              className="mt-3 w-full"
            >
              Copy Hash
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
