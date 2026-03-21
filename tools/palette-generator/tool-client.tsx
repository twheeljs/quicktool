"use client"
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type PaletteType = 'complementary' | 'analogous' | 'triadic' | 'split-complementary' | 'tetradic' | 'monochromatic'

interface PaletteColor {
  hex: string
  rgb: { r: number; g: number; b: number }
  hsl: { h: number; s: number; l: number }
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { h: 0, s: 0, l: 0 }

  const r = parseInt(result[1], 16) / 255
  const g = parseInt(result[2], 16) / 255
  const b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 }
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100
  l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 }
}

export function PaletteGenerator() {
  const [baseColor, setBaseColor] = useState('#3b82f6')
  const [paletteType, setPaletteType] = useState<PaletteType>('complementary')
  const [palette, setPalette] = useState<PaletteColor[]>([])
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    generatePalette()
  }, [baseColor, paletteType])

  const generatePalette = () => {
    const hsl = hexToHsl(baseColor)
    const colors: number[] = []

    switch (paletteType) {
      case 'complementary':
        colors.push(hsl.h, (hsl.h + 180) % 360)
        break
      case 'analogous':
        colors.push((hsl.h - 30 + 360) % 360, hsl.h, (hsl.h + 30) % 360)
        break
      case 'triadic':
        colors.push(hsl.h, (hsl.h + 120) % 360, (hsl.h + 240) % 360)
        break
      case 'split-complementary':
        colors.push(hsl.h, (hsl.h + 150) % 360, (hsl.h + 210) % 360)
        break
      case 'tetradic':
        colors.push(hsl.h, (hsl.h + 90) % 360, (hsl.h + 180) % 360, (hsl.h + 270) % 360)
        break
      case 'monochromatic':
        colors.push(hsl.h)
        break
    }

    const paletteColors: PaletteColor[] = colors.map(h => {
      const hex = hslToHex(h, hsl.s, hsl.l)
      return {
        hex,
        rgb: hexToRgb(hex),
        hsl: { h, s: hsl.s, l: hsl.l }
      }
    })

    // Add lightness variations for monochromatic
    if (paletteType === 'monochromatic') {
      const variations = [20, 35, 50, 65, 80]
      setPalette(variations.map(l => {
        const hex = hslToHex(hsl.h, hsl.s, l)
        return {
          hex,
          rgb: hexToRgb(hex),
          hsl: { h: hsl.h, s: hsl.s, l }
        }
      }))
    } else {
      // Add light and dark variations for each hue
      const expandedPalette: PaletteColor[] = []
      paletteColors.forEach(c => {
        expandedPalette.push({
          hex: hslToHex(c.hsl.h, c.hsl.s, Math.max(20, c.hsl.l - 20)),
          rgb: hexToRgb(hslToHex(c.hsl.h, c.hsl.s, Math.max(20, c.hsl.l - 20))),
          hsl: { ...c.hsl, l: Math.max(20, c.hsl.l - 20) }
        })
        expandedPalette.push(c)
        expandedPalette.push({
          hex: hslToHex(c.hsl.h, c.hsl.s, Math.min(80, c.hsl.l + 20)),
          rgb: hexToRgb(hslToHex(c.hsl.h, c.hsl.s, Math.min(80, c.hsl.l + 20))),
          hsl: { ...c.hsl, l: Math.min(80, c.hsl.l + 20) }
        })
      })
      setPalette(expandedPalette)
    }
  }

  const copyColor = (hex: string) => {
    navigator.clipboard.writeText(hex)
    setCopied(hex)
    setTimeout(() => setCopied(null), 1500)
  }

  const exportCSS = () => {
    const css = palette.map((c, i) => `--color-${i + 1}: ${c.hex};`).join('\n')
    navigator.clipboard.writeText(`:root {\n${css}\n}`)
  }

  const exportJSON = () => {
    const json = JSON.stringify(palette.map(c => c.hex), null, 2)
    navigator.clipboard.writeText(json)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4 space-y-4">
            <h3 className="font-semibold">Palette Settings</h3>

            <div className="flex items-center gap-4">
              <input
                type="color"
                value={baseColor}
                onChange={e => setBaseColor(e.target.value)}
                className="w-16 h-16 rounded cursor-pointer border-0"
              />
              <div className="flex-1">
                <label className="text-sm text-gray-600">Base Color</label>
                <Input
                  value={baseColor}
                  onChange={e => setBaseColor(e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-2">Palette Type</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'complementary', label: 'Complementary' },
                  { value: 'analogous', label: 'Analogous' },
                  { value: 'triadic', label: 'Triadic' },
                  { value: 'split-complementary', label: 'Split Complement' },
                  { value: 'tetradic', label: 'Tetradic' },
                  { value: 'monochromatic', label: 'Monochromatic' }
                ].map(t => (
                  <Button
                    key={t.value}
                    size="sm"
                    variant={paletteType === t.value ? 'default' : 'outline'}
                    onClick={() => setPaletteType(t.value as PaletteType)}
                  >
                    {t.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold">Generated Palette</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={exportCSS}>Export CSS</Button>
                <Button size="sm" variant="outline" onClick={exportJSON}>Export JSON</Button>
              </div>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {palette.map((color, i) => (
                <button
                  key={i}
                  onClick={() => copyColor(color.hex)}
                  className="aspect-square rounded border cursor-pointer hover:scale-105 transition-transform relative group"
                  style={{ backgroundColor: color.hex }}
                  title={`${color.hex}\nRGB: ${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}`}
                >
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-mono bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded">
                    {copied === color.hex ? 'Copied!' : color.hex}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
