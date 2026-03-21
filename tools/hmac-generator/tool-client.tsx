"use client"
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

export function HmacGenerator() {
  const [message, setMessage] = useState('')
  const [key, setKey] = useState('')
  const [algorithm, setAlgorithm] = useState<'SHA-256' | 'SHA-384' | 'SHA-512'>('SHA-256')
  const [hmac, setHmac] = useState('')

  useEffect(() => {
    generateHmac()
  }, [message, key, algorithm])

  const generateHmac = async () => {
    if (!message || !key) {
      setHmac('')
      return
    }

    try {
      const encoder = new TextEncoder()
      const keyData = encoder.encode(key)
      const messageData = encoder.encode(message)

      const cryptoKey = await crypto.subtle.importKey(
        'raw', keyData, { name: 'HMAC', hash: algorithm }, false, ['sign']
      )

      const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData)
      const hashArray = Array.from(new Uint8Array(signature))
      setHmac(hashArray.map(b => b.toString(16).padStart(2, '0')).join(''))
    } catch {
      setHmac('')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['SHA-256', 'SHA-384', 'SHA-512'].map(alg => (
          <Button
            key={alg}
            size="sm"
            variant={algorithm === alg ? 'default' : 'outline'}
            onClick={() => setAlgorithm(alg as typeof algorithm)}
          >
            {alg}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Message</label>
            <Textarea
              className="min-h-[120px]"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Enter message..."
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300 block mb-1">Secret Key</label>
            <Input
              type="password"
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="Enter secret key..."
            />
          </div>
        </div>

        <Card>
          <CardContent className="pt-4">
            <label className="text-sm text-gray-600 block mb-1">HMAC Signature</label>
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 min-h-[120px]">
              <pre className="font-mono text-sm break-all">{hmac || 'Enter message and key to generate HMAC'}</pre>
            </div>
            <Button
              onClick={() => navigator.clipboard.writeText(hmac)}
              disabled={!hmac}
              variant="outline"
              className="mt-3 w-full"
            >
              Copy HMAC
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
