'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'

type OutputFormat = 'image/jpeg' | 'image/webp' | 'image/png'

export function ImageCompressor() {
  const [image, setImage] = useState<string | null>(null)
  const [compressedImage, setCompressedImage] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState(0)
  const [compressedSize, setCompressedSize] = useState(0)
  const [quality, setQuality] = useState(80)
  const [format, setFormat] = useState<OutputFormat>('image/jpeg')
  const [fileName, setFileName] = useState('image')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setOriginalSize(file.size)

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)
      setCompressedImage(null)
      setCompressedSize(0)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  const compressImage = useCallback(() => {
    if (!imageRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imageRef.current
    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img, 0, 0)

    const compressed = canvas.toDataURL(format, quality / 100)
    setCompressedImage(compressed)

    // Calculate compressed size
    const base64Length = compressed.split(',')[1].length
    const sizeInBytes = (base64Length * 3) / 4
    setCompressedSize(sizeInBytes)
  }, [quality, format])

  const downloadImage = useCallback(() => {
    if (!compressedImage) return

    const extension = format.split('/')[1]
    const link = document.createElement('a')
    link.download = `${fileName}-compressed.${extension}`
    link.href = compressedImage
    link.click()
  }, [compressedImage, format, fileName])

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const savings = originalSize > 0 && compressedSize > 0
    ? Math.round((1 - compressedSize / originalSize) * 100)
    : 0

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
            <p className="text-sm">Supports PNG, JPG, WebP</p>
          </div>
        </label>
      </div>

      {image && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Quality: {quality}%</label>
              <input
                type="range"
                min="1"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Output Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
              >
                <option value="image/jpeg">JPG</option>
                <option value="image/webp">WebP</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
          </div>

          <Button onClick={compressImage} className="w-full">Compress Image</Button>

          {compressedImage && (
            <>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Original</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                  <p className="mt-2">{formatBytes(originalSize)}</p>
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Compressed</p>
                  <img src={compressedImage} alt="Compressed" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                  <p className="mt-2">{formatBytes(compressedSize)}</p>
                </div>
              </div>

              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-lg font-semibold text-green-700 dark:text-green-400">
                  {savings > 0 ? `${savings}% smaller` : 'No size reduction'}
                </p>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download Compressed Image</Button>
                <Button variant="outline" onClick={() => {
                  setImage(null)
                  setCompressedImage(null)
                  setOriginalSize(0)
                  setCompressedSize(0)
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
