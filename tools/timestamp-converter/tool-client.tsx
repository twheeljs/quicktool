"use client"
import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const LS_KEY = 'toolhub:timestamp-converter:last'

export function TimestampConverter() {
  const [unix, setUnix] = useState<string>(`${Math.floor(Date.now()/1000)}`)
  const [iso, setIso] = useState<string>(new Date().toISOString())
  const saveTimer = useRef<number | null>(null)

  useEffect(() => { try { const v = localStorage.getItem(LS_KEY); if (v) { const obj = JSON.parse(v); if (obj.unix) setUnix(obj.unix); if (obj.iso) setIso(obj.iso) } } catch {} }, [])
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => { try { localStorage.setItem(LS_KEY, JSON.stringify({ unix, iso })) } catch {} }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [unix, iso])

  const fromUnix = () => {
    const n = Number(unix)
    if (!Number.isFinite(n)) return
    const ms = n > 1e12 ? n : n * 1000
    setIso(new Date(ms).toISOString())
  }
  const toUnix = () => {
    const d = new Date(iso)
    if (isNaN(d.getTime())) return
    setUnix(String(Math.floor(d.getTime()/1000)))
  }
  const now = () => { const d = new Date(); setUnix(String(Math.floor(d.getTime()/1000))); setIso(d.toISOString()) }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm block mb-1">UNIX Timestamp</label>
          <Input value={unix} onChange={e => setUnix(e.target.value)} aria-label="UNIX timestamp" />
          <div className="mt-2 flex gap-2 text-sm">
            <Button variant="outline" onClick={fromUnix}>To ISO</Button>
            <Button variant="outline" onClick={now}>Now</Button>
          </div>
        </div>
        <div>
          <label className="text-sm block mb-1">ISO 8601</label>
          <Input value={iso} onChange={e => setIso(e.target.value)} aria-label="ISO date" />
          <div className="mt-2 flex gap-2 text-sm">
            <Button variant="outline" onClick={toUnix}>To UNIX</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

