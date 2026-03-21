'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'

export function JpgToPng() {
  const [image, setImage] = useState<string | null>(null)
  const [converted, setConverted] = useState<string | null>(null)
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
    ctx.drawImage(img, 0, 0)

    const convertedData = canvas.toDataURL('image/png')
    setConverted(convertedData)
  }, [])

  const downloadImage = useCallback(() => {
    if (!converted) return

    const link = document.createElement('a')
    link.download = `${fileName}.png`
    link.href = converted
    link.click()
  }, [converted, fileName])

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          accept="image/jpeg,image/jpg"
          onChange={handleFileChange}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="text-gray-600 dark:text-gray-400">
            <p className="text-lg mb-2">Drop a JPG image here or click to upload</p>
            <p className="text-sm">Accepts JPG/JPEG files only</p>
          </div>
        </label>
      </div>

      {image && (
        <div className="space-y-4">
          <Button onClick={convertImage} className="w-full">Convert to PNG</Button>

          {converted && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Original JPG</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Converted PNG</p>
                  <img src={converted} alt="Converted" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download PNG</Button>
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
