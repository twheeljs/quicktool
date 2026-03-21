"use client"
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface ColorValues {
  hex: string
  rgb: { r: number; g: number; b: number }
  hsl: { h: number; s: number; l: number }
}

export function ColorPicker() {
  const [color, setColor] = useState<string>('#3b82f6')
  const [values, setValues] = useState<ColorValues | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    updateColorValues(color)
  }, [color])

  const updateColorValues = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    if (!result) return

    const r = parseInt(result[1], 16)
    const g = parseInt(result[2], 16)
    const b = parseInt(result[3], 16)

    // Convert to HSL
    const rNorm = r / 255
    const gNorm = g / 255
    const bNorm = b / 255

    const max = Math.max(rNorm, gNorm, bNorm)
    const min = Math.min(rNorm, gNorm, bNorm)
    let h = 0
    let s = 0
    const l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

      switch (max) {
        case rNorm:
          h = ((gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0)) / 6
          break
        case gNorm:
          h = ((bNorm - rNorm) / d + 2) / 6
          break
        case bNorm:
          h = ((rNorm - gNorm) / d + 4) / 6
          break
      }
    }

    setValues({
      hex: hex.startsWith('#') ? hex : `#${hex}`,
      rgb: { r, g, b },
      hsl: {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
      }
    })
  }

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value
    setColor(newColor)
    addToHistory(newColor)
  }

  const addToHistory = (c: string) => {
    setHistory(prev => {
      const filtered = prev.filter(h => h !== c)
      return [c, ...filtered].slice(0, 10)
    })
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(null), 1500)
  }

  const parseAndSetColor = (input: string, type: 'hex' | 'rgb' | 'hsl') => {
    if (type === 'hex') {
      let hex = input.trim()
      if (!hex.startsWith('#')) hex = '#' + hex
      if (/^#[a-f\d]{6}$/i.test(hex)) {
        setColor(hex)
        addToHistory(hex)
      }
    }
  }

  const rgbString = values ? `rgb(${values.rgb.r}, ${values.rgb.g}, ${values.rgb.b})` : ''
  const hslString = values ? `hsl(${values.hsl.h}, ${values.hsl.s}%, ${values.hsl.l}%)` : ''

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4 space-y-4">
            <h3 className="font-semibold">Color Picker</h3>

            <div className="flex items-center gap-4">
              <input
                type="color"
                value={color}
                onChange={handleColorChange}
                className="w-20 h-20 rounded cursor-pointer border-0"
              />
              <div className="flex-1">
                <label className="text-sm text-gray-600">HEX Value</label>
                <Input
                  value={color}
                  onChange={e => {
                    setColor(e.target.value)
                    parseAndSetColor(e.target.value, 'hex')
                  }}
                  placeholder="#000000"
                  className="font-mono"
                />
              </div>
            </div>

            {history.length > 0 && (
              <div>
                <label className="text-sm text-gray-600 block mb-2">Recent Colors</label>
                <div className="flex gap-2 flex-wrap">
                  {history.map((h, i) => (
                    <button
                      key={i}
                      onClick={() => setColor(h)}
                      className="w-8 h-8 rounded border cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: h }}
                      title={h}
                    />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <h3 className="font-semibold mb-3">Color Values</h3>

            {values && (
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded">
                  <div>
                    <span className="text-sm text-gray-600">HEX</span>
                    <p className="font-mono font-medium">{values.hex}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={copied === 'hex' ? 'default' : 'outline'}
                    onClick={() => copyToClipboard(values.hex, 'hex')}
                  >
                    {copied === 'hex' ? 'Copied!' : 'Copy'}
                  </Button>
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-3 rounded">
                  <div>
                    <span className="text-sm text-gray-600">RGB</span>
                    <p className="font-mono font-medium">{rgbString}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={copied === 'rgb' ? 'default' : 'outline'}
                    onClick={() => copyToClipboard(rgbString, 'rgb')}
                  >
                    {copied === 'rgb' ? 'Copied!' : 'Copy'}
                  </Button>
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-3 rounded">
                  <div>
                    <span className="text-sm text-gray-600">HSL</span>
                    <p className="font-mono font-medium">{hslString}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={copied === 'hsl' ? 'default' : 'outline'}
                    onClick={() => copyToClipboard(hslString, 'hsl')}
                  >
                    {copied === 'hsl' ? 'Copied!' : 'Copy'}
                  </Button>
                </div>

                <div
                  className="h-16 rounded border mt-4"
                  style={{ backgroundColor: values.hex }}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
