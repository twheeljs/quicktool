'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'

export function ImageRotator() {
  const [image, setImage] = useState<string | null>(null)
  const [fileName, setFileName] = useState('image')
  const [rotation, setRotation] = useState(0)
  const [flipH, setFlipH] = useState(false)
  const [flipV, setFlipV] = useState(false)
  const [bgColor, setBgColor] = useState('#ffffff')
  const [transparentBg, setTransparentBg] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setRotation(0)
    setFlipH(false)
    setFlipV(false)

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  const rotateQuick = useCallback((angle: number) => {
    setRotation((prev) => (prev + angle) % 360)
  }, [])

  const applyTransforms = useCallback(() => {
    if (!imageRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imageRef.current
    const radians = (rotation * Math.PI) / 180

    // Calculate new canvas size
    const sin = Math.abs(Math.sin(radians))
    const cos = Math.abs(Math.cos(radians))
    const newWidth = img.width * cos + img.height * sin
    const newHeight = img.width * sin + img.height * cos

    canvas.width = newWidth
    canvas.height = newHeight

    // Clear and fill background
    ctx.clearRect(0, 0, newWidth, newHeight)
    if (!transparentBg) {
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, newWidth, newHeight)
    }

    // Apply transformations
    ctx.translate(newWidth / 2, newHeight / 2)
    ctx.rotate(radians)
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1)
    ctx.drawImage(img, -img.width / 2, -img.height / 2)

    const link = document.createElement('a')
    link.download = `${fileName}-rotated.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [rotation, flipH, flipV, bgColor, transparentBg, fileName])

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
            <label className="block text-sm font-medium mb-2">Quick Rotate</label>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => rotateQuick(-90)}>↺ 90°</Button>
              <Button variant="outline" onClick={() => rotateQuick(180)}>↻ 180°</Button>
              <Button variant="outline" onClick={() => rotateQuick(90)}>↻ 90°</Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Custom Angle: {rotation}°</label>
            <input
              type="range"
              min="0"
              max="360"
              value={rotation}
              onChange={(e) => setRotation(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={flipH}
                onChange={(e) => setFlipH(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">Flip Horizontal</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={flipV}
                onChange={(e) => setFlipV(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">Flip Vertical</span>
            </label>
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">Transparent Background</span>
            </label>
            {!transparentBg && (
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
            )}
          </div>

          <div
            className="border rounded-lg p-4 dark:border-gray-700 overflow-hidden"
            style={{ backgroundColor: transparentBg ? 'repeating-conic-gradient(#80808020 0 25%, transparent 0 50%) 50%/16px 16px' : bgColor }}
          >
            <img
              src={image}
              alt="Preview"
              style={{
                transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
                maxHeight: '300px'
              }}
              className="mx-auto transition-transform"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={applyTransforms} className="flex-1">Download Rotated Image</Button>
            <Button variant="outline" onClick={() => {
              setImage(null)
              setRotation(0)
              setFlipH(false)
              setFlipV(false)
            }}>Clear</Button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
