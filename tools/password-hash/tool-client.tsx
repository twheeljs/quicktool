"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export function PasswordHash() {
  const [password, setPassword] = useState('')
  const [iterations, setIterations] = useState(100000)
  const [result, setResult] = useState<{ hash: string; salt: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const generateHash = async () => {
    if (!password) return
    setLoading(true)

    try {
      // Generate random salt
      const saltBuffer = crypto.getRandomValues(new Uint8Array(16))
      const salt = Array.from(saltBuffer).map(b => b.toString(16).padStart(2, '0')).join('')

      // Import password as key
      const encoder = new TextEncoder()
      const passwordBuffer = encoder.encode(password)

      const keyMaterial = await crypto.subtle.importKey(
        'raw', passwordBuffer, 'PBKDF2', false, ['deriveBits']
      )

      // Derive bits using PBKDF2
      const derivedBits = await crypto.subtle.deriveBits(
        {
          name: 'PBKDF2',
          salt: saltBuffer,
          iterations: iterations,
          hash: 'SHA-256'
        },
        keyMaterial,
        256
      )

      const hashArray = Array.from(new Uint8Array(derivedBits))
      const hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')

      setResult({ hash, salt })
    } catch (err) {
      console.error('Hash generation failed:', err)
    }

    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4 space-y-4">
            <h3 className="font-semibold">Generate Password Hash</h3>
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
              <label className="text-sm text-gray-600 block mb-1">Iterations: {iterations.toLocaleString()}</label>
              <input
                type="range"
                min="10000"
                max="500000"
                step="10000"
                value={iterations}
                onChange={e => setIterations(parseInt(e.target.value))}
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
            <h3 className="font-semibold mb-3">Result</h3>
            {result ? (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Salt (hex)</label>
                  <pre className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-sm font-mono break-all">{result.salt}</pre>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Hash (hex)</label>
                  <pre className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-sm font-mono break-all">{result.hash}</pre>
                </div>
                <Button
                  onClick={() => navigator.clipboard.writeText(`${result.salt}:${result.hash}`)}
                  variant="outline"
                  className="w-full"
                >
                  Copy Salt:Hash
                </Button>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm">Enter a password and generate hash</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
