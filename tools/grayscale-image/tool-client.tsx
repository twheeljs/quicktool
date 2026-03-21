'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'

export function GrayscaleImage() {
  const [image, setImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [intensity, setIntensity] = useState(100)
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
      setProcessedImage(null)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
        applyGrayscale(img, intensity)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [intensity])

  const applyGrayscale = useCallback((img: HTMLImageElement | null, grayIntensity: number) => {
    if (!img || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = img.width
    canvas.height = img.height

    // Draw original image
    ctx.drawImage(img, 0, 0)

    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data

    // Apply grayscale with intensity
    const factor = grayIntensity / 100

    for (let i = 0; i < data.length; i += 4) {
      const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
      data[i] = data[i] + (gray - data[i]) * factor     // R
      data[i + 1] = data[i + 1] + (gray - data[i + 1]) * factor  // G
      data[i + 2] = data[i + 2] + (gray - data[i + 2]) * factor  // B
    }

    ctx.putImageData(imageData, 0, 0)
    setProcessedImage(canvas.toDataURL('image/png'))
  }, [])

  useEffect(() => {
    if (imageRef.current) {
      applyGrayscale(imageRef.current, intensity)
    }
  }, [intensity, applyGrayscale])

  const downloadImage = useCallback(() => {
    if (!processedImage) return

    const link = document.createElement('a')
    link.download = `${fileName}-grayscale.png`
    link.href = processedImage
    link.click()
  }, [processedImage, fileName])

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
          <div>
            <label className="block text-sm font-medium mb-1">Grayscale Intensity: {intensity}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {processedImage && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Original</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Grayscale</p>
                  <img src={processedImage} alt="Grayscale" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download Grayscale Image</Button>
                <Button variant="outline" onClick={() => {
                  setImage(null)
                  setProcessedImage(null)
                  setIntensity(100)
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
