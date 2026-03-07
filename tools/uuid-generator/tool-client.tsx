"use client"
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function genV4() {
  const b = new Uint8Array(16)
  crypto.getRandomValues(b)
  b[6] = (b[6] & 0x0f) | 0x40
  b[8] = (b[8] & 0x3f) | 0x80
  const hex = [...b].map(x => x.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`
}

export function UuidGenerator() {
  const [uuid, setUuid] = useState(genV4())
  useEffect(() => { setUuid(genV4()) }, [])
  const copy = async () => { try { await navigator.clipboard.writeText(uuid) } catch {} }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <Button variant="outline" onClick={() => setUuid(genV4())}>Generate</Button>
        <Button variant="outline" onClick={copy}>Copy</Button>
      </div>
      <Card><CardContent className="py-3"><code className="text-sm">{uuid}</code></CardContent></Card>
    </div>
  )
}

