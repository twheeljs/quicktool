'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'

export function PngToJpg() {
  const [image, setImage] = useState<string | null>(null)
  const [converted, setConverted] = useState<string | null>(null)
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

    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0)

    const convertedData = canvas.toDataURL('image/jpeg', quality / 100)
    setConverted(convertedData)
  }, [quality, bgColor])

  const downloadImage = useCallback(() => {
    if (!converted) return

    const link = document.createElement('a')
    link.download = `${fileName}.jpg`
    link.href = converted
    link.click()
  }, [converted, fileName])

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          accept="image/png"
          onChange={handleFileChange}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="text-gray-600 dark:text-gray-400">
            <p className="text-lg mb-2">Drop a PNG image here or click to upload</p>
            <p className="text-sm">Accepts PNG files only</p>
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
              <label className="block text-sm font-medium mb-1">Background Color</label>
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
          </div>

          <Button onClick={convertImage} className="w-full">Convert to JPG</Button>

          {converted && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 dark:border-gray-700" style={{ backgroundColor: bgColor }}>
                  <p className="font-medium mb-2">Original PNG</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Converted JPG</p>
                  <img src={converted} alt="Converted" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download JPG</Button>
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
