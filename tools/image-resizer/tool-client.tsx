'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'

const PRESETS = [
  { name: 'Avatar', width: 128, height: 128 },
  { name: 'Thumbnail', width: 256, height: 256 },
  { name: 'Social (Square)', width: 1080, height: 1080 },
  { name: 'Social (Landscape)', width: 1200, height: 630 },
  { name: 'HD', width: 1920, height: 1080 },
]

export function ImageResizer() {
  const [image, setImage] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 })
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)
  const [lockRatio, setLockRatio] = useState(true)
  const [fileName, setFileName] = useState('image')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name.replace(/\.[^.]+$/, ''))

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
        setOriginalSize({ width: img.width, height: img.height })
        setWidth(img.width)
        setHeight(img.height)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  const handleWidthChange = useCallback((newWidth: number) => {
    setWidth(newWidth)
    if (lockRatio && originalSize.width > 0) {
      const ratio = originalSize.height / originalSize.width
      setHeight(Math.round(newWidth * ratio))
    }
  }, [lockRatio, originalSize])

  const handleHeightChange = useCallback((newHeight: number) => {
    setHeight(newHeight)
    if (lockRatio && originalSize.height > 0) {
      const ratio = originalSize.width / originalSize.height
      setWidth(Math.round(newHeight * ratio))
    }
  }, [lockRatio, originalSize])

  const applyPreset = useCallback((preset: typeof PRESETS[0]) => {
    if (lockRatio && originalSize.width > 0) {
      const ratio = Math.min(preset.width / originalSize.width, preset.height / originalSize.height)
      setWidth(Math.round(originalSize.width * ratio))
      setHeight(Math.round(originalSize.height * ratio))
    } else {
      setWidth(preset.width)
      setHeight(preset.height)
    }
  }, [lockRatio, originalSize])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(file)
      if (fileInputRef.current) {
        fileInputRef.current.files = dataTransfer.files
        fileInputRef.current.dispatchEvent(new Event('change', { bubbles: true }))
      }
    }
  }, [])

  const downloadImage = useCallback(() => {
    if (!imageRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = width
    canvas.height = height
    ctx.drawImage(imageRef.current, 0, 0, width, height)

    const link = document.createElement('a')
    link.download = `${fileName}-${width}x${height}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [width, height, fileName])

  return (
    <div className="space-y-4">
      <div
        className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <input
          ref={fileInputRef}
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
              <label className="block text-sm font-medium mb-1">Width (px)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height (px)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="lock-ratio"
              checked={lockRatio}
              onChange={(e) => setLockRatio(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="lock-ratio" className="text-sm">Lock aspect ratio</label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Presets</label>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <Button
                  key={preset.name}
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset(preset)}
                >
                  {preset.name} ({preset.width}×{preset.height})
                </Button>
              ))}
            </div>
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-400">
            Original: {originalSize.width} × {originalSize.height} → New: {width} × {height}
          </div>

          <div className="border rounded-lg p-4 dark:border-gray-700">
            <img
              src={image}
              alt="Preview"
              style={{ maxWidth: '100%', maxHeight: '300px', width: 'auto', height: 'auto' }}
              className="mx-auto"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={downloadImage} className="flex-1">Download Resized Image</Button>
            <Button variant="outline" onClick={() => {
              setImage(null)
              setOriginalSize({ width: 0, height: 0 })
              setWidth(0)
              setHeight(0)
            }}>Clear</Button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
