"use client"
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface ColorStop {
  id: string
  color: string
  position: number
}

const presetGradients = [
  { name: 'Sunset', stops: [{ color: '#ff7e5f', position: 0 }, { color: '#feb47b', position: 100 }] },
  { name: 'Ocean', stops: [{ color: '#2193b0', position: 0 }, { color: '#6dd5ed', position: 100 }] },
  { name: 'Purple', stops: [{ color: '#667eea', position: 0 }, { color: '#764ba2', position: 100 }] },
  { name: 'Green', stops: [{ color: '#11998e', position: 0 }, { color: '#38ef7d', position: 100 }] },
  { name: 'Fire', stops: [{ color: '#f12711', position: 0 }, { color: '#f5af19', position: 100 }] },
]

export function GradientGenerator() {
  const [type, setType] = useState<'linear' | 'radial'>('linear')
  const [angle, setAngle] = useState(135)
  const [stops, setStops] = useState<ColorStop[]>([
    { id: '1', color: '#667eea', position: 0 },
    { id: '2', color: '#764ba2', position: 100 }
  ])
  const [cssCode, setCssCode] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    generateCSS()
  }, [type, angle, stops])

  const generateCSS = () => {
    const sortedStops = [...stops].sort((a, b) => a.position - b.position)
    const stopsCSS = sortedStops.map(s => `${s.color} ${s.position}%`).join(', ')

    if (type === 'linear') {
      setCssCode(`background: linear-gradient(${angle}deg, ${stopsCSS});`)
    } else {
      setCssCode(`background: radial-gradient(circle, ${stopsCSS});`)
    }
  }

  const addStop = () => {
    const newStop: ColorStop = {
      id: Date.now().toString(),
      color: '#ffffff',
      position: 50
    }
    setStops([...stops, newStop])
  }

  const removeStop = (id: string) => {
    if (stops.length > 2) {
      setStops(stops.filter(s => s.id !== id))
    }
  }

  const updateStop = (id: string, updates: Partial<ColorStop>) => {
    setStops(stops.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  const copyCSS = () => {
    navigator.clipboard.writeText(cssCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const applyPreset = (preset: typeof presetGradients[0]) => {
    setStops(preset.stops.map((s, i) => ({
      id: (i + 1).toString(),
      color: s.color,
      position: s.position
    })))
  }

  const gradientStyle = type === 'linear'
    ? `linear-gradient(${angle}deg, ${stops.sort((a, b) => a.position - b.position).map(s => `${s.color} ${s.position}%`).join(', ')})`
    : `radial-gradient(circle, ${stops.sort((a, b) => a.position - b.position).map(s => `${s.color} ${s.position}%`).join(', ')})`

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4 space-y-4">
            <h3 className="font-semibold">Gradient Settings</h3>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant={type === 'linear' ? 'default' : 'outline'}
                onClick={() => setType('linear')}
              >
                Linear
              </Button>
              <Button
                size="sm"
                variant={type === 'radial' ? 'default' : 'outline'}
                onClick={() => setType('radial')}
              >
                Radial
              </Button>
            </div>

            {type === 'linear' && (
              <div>
                <label className="text-sm text-gray-600">Angle: {angle}°</label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={e => setAngle(parseInt(e.target.value))}
                  className="w-full mt-1"
                />
              </div>
            )}

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-gray-600">Color Stops</label>
                <Button size="sm" variant="outline" onClick={addStop}>Add Stop</Button>
              </div>

              <div className="space-y-2">
                {stops.map((stop) => (
                  <div key={stop.id} className="flex items-center gap-2">
                    <input
                      type="color"
                      value={stop.color}
                      onChange={e => updateStop(stop.id, { color: e.target.value })}
                      className="w-10 h-10 rounded cursor-pointer border-0"
                    />
                    <Input
                      value={stop.color}
                      onChange={e => updateStop(stop.id, { color: e.target.value })}
                      className="w-24 font-mono text-sm"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={e => updateStop(stop.id, { position: parseInt(e.target.value) })}
                      className="flex-1"
                    />
                    <span className="text-sm w-12 text-right">{stop.position}%</span>
                    {stops.length > 2 && (
                      <Button size="sm" variant="ghost" onClick={() => removeStop(stop.id)}>×</Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-2">Presets</label>
              <div className="flex gap-2 flex-wrap">
                {presetGradients.map(preset => (
                  <Button
                    key={preset.name}
                    size="sm"
                    variant="outline"
                    onClick={() => applyPreset(preset)}
                  >
                    {preset.name}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <h3 className="font-semibold mb-3">Preview & CSS</h3>

            <div
              className="h-40 rounded border mb-4"
              style={{ background: gradientStyle }}
            />

            <div className="bg-gray-50 p-3 rounded">
              <pre className="text-sm overflow-x-auto">{cssCode}</pre>
            </div>

            <Button
              className="mt-3 w-full"
              onClick={copyCSS}
              variant={copied ? 'default' : 'outline'}
            >
              {copied ? 'Copied!' : 'Copy CSS'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
