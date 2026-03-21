'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'

export function BlurImage() {
  const [image, setImage] = useState<string | null>(null)
  const [blurredImage, setBlurredImage] = useState<string | null>(null)
  const [blurAmount, setBlurAmount] = useState(10)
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
      setBlurredImage(null)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
        applyBlur(img, blurAmount)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [blurAmount])

  const applyBlur = useCallback((img: HTMLImageElement | null, blur: number) => {
    if (!img || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = img.width
    canvas.height = img.height

    // Apply CSS filter for blur
    ctx.filter = `blur(${blur}px)`
    ctx.drawImage(img, 0, 0)

    setBlurredImage(canvas.toDataURL('image/png'))
  }, [])

  useEffect(() => {
    if (imageRef.current) {
      applyBlur(imageRef.current, blurAmount)
    }
  }, [blurAmount, applyBlur])

  const downloadImage = useCallback(() => {
    if (!blurredImage) return

    const link = document.createElement('a')
    link.download = `${fileName}-blurred.png`
    link.href = blurredImage
    link.click()
  }, [blurredImage, fileName])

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
            <label className="block text-sm font-medium mb-1">Blur Amount: {blurAmount}px</label>
            <input
              type="range"
              min="1"
              max="50"
              value={blurAmount}
              onChange={(e) => setBlurAmount(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {blurredImage && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Original</p>
                  <img src={image} alt="Original" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
                <div className="border rounded-lg p-4 dark:border-gray-700">
                  <p className="font-medium mb-2">Blurred</p>
                  <img src={blurredImage} alt="Blurred" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={downloadImage} className="flex-1">Download Blurred Image</Button>
                <Button variant="outline" onClick={() => {
                  setImage(null)
                  setBlurredImage(null)
                  setBlurAmount(10)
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
