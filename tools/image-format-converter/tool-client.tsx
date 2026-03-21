'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'

type OutputFormat = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif'

const FORMATS: { value: OutputFormat; label: string }[] = [
  { value: 'image/png', label: 'PNG' },
  { value: 'image/jpeg', label: 'JPG' },
  { value: 'image/webp', label: 'WebP' },
  { value: 'image/gif', label: 'GIF' },
]

export function ImageFormatConverter() {
  const [image, setImage] = useState<string | null>(null)
  const [converted, setConverted] = useState<string | null>(null)
  const [format, setFormat] = useState<OutputFormat>('image/webp')
  const [quality, setQuality] = useState(90)
  const [bgColor, setBgColor] = useState('#ffffff')
  const [fileName, setFileName] = useState('image')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name.replace(/\.[^.]+$/, ''))

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)
      setConverted(null)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  const convertImage = useCallback(() => {
    if (!imageRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imageRef.current
    canvas.width = img.width
    canvas.height = img.height

    // Fill background for formats that don't support transparency
    if (format === 'image/jpeg') {
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    ctx.drawImage(img, 0, 0)

    const mimeType = format === 'image/gif' ? 'image/png' : format // Canvas doesn't support GIF encoding
    const convertedData = canvas.toDataURL(mimeType, quality / 100)
    setConverted(convertedData)
  }, [format, quality, bgColor])

  const downloadImage = useCallback(() => {
    if (!converted) return

    const extensions: Record<OutputFormat, string> = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/webp': 'webp',
      'image/gif': 'gif',
    }

    const link = document.createElement('a')
    link.download = `${fileName}.${extensions[format]}`
    link.href = converted
    link.click()
  }, [converted, format, fileName])

  const needsBackground = format === 'image/jpeg'

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="text-gray-600 dark:text-gray-400">
            <p className="text-lg mb-2">Drop an image here or click to upload</p>
            <p className="text-sm">Supports PNG, JPG, WebP, GIF</p>
          </div>
        </label>
      </div>

      {image && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Output Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
              >
                {FORMATS.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Quality: {quality}%</label>
              <input
                type="range"
                min="1"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full"
                disabled={format === 'image/png'}
              />
            </div>
          </div>

          {needsBackground && (
            <div>
              <label className="block text-sm font-medium mb-1">Background Color (for transparency)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-12 h-10 border rounded"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
                />
              </div>
            </div>
          )}

          <Button onClick={convertImage} className="w-full">Convert Image</Button>

          {converted && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Original</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Converted</p>
                  <img src={converted} alt="Converted" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download Converted Image</Button>
                <Button variant="outline" onClick={() => {
                  setImage(null)
                  setConverted(null)
                }}>Clear</Button>
              </div>
            </>
          )}
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
