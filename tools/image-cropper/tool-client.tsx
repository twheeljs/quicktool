'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'

const ASPECT_RATIOS = [
  { name: 'Free', ratio: null },
  { name: '1:1', ratio: 1 },
  { name: '4:3', ratio: 4 / 3 },
  { name: '3:4', ratio: 3 / 4 },
  { name: '16:9', ratio: 16 / 9 },
  { name: '9:16', ratio: 9 / 16 },
  { name: '3:2', ratio: 3 / 2 },
  { name: '2:3', ratio: 2 / 3 },
]

interface CropArea {
  x: number
  y: number
  width: number
  height: number
}

export function ImageCropper() {
  const [image, setImage] = useState<string | null>(null)
  const [fileName, setFileName] = useState('image')
  const [aspectRatio, setAspectRatio] = useState<number | null>(null)
  const [cropArea, setCropArea] = useState<CropArea | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 })

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const displayRef = useRef<{ scale: number; offsetX: number; offsetY: number }>({ scale: 1, offsetX: 0, offsetY: 0 })

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setCropArea(null)

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)

      const img = new Image()
      img.onload = () => {
        imageRef.current = img
        setImageDimensions({ width: img.width, height: img.height })
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  const getMousePosition = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 }

    const rect = containerRef.current.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const pos = getMousePosition(e)
    setIsDragging(true)
    setDragStart(pos)
    setCropArea({ x: pos.x, y: pos.y, width: 0, height: 0 })
  }, [getMousePosition])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return

    const pos = getMousePosition(e)
    let width = pos.x - dragStart.x
    let height = pos.y - dragStart.y

    if (aspectRatio) {
      if (Math.abs(width) > Math.abs(height)) {
        height = width / aspectRatio
      } else {
        width = height * aspectRatio
      }
    }

    setCropArea({
      x: width >= 0 ? dragStart.x : dragStart.x + width,
      y: height >= 0 ? dragStart.y : dragStart.y + height,
      width: Math.abs(width),
      height: Math.abs(height)
    })
  }, [isDragging, dragStart, aspectRatio, getMousePosition])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const cropImage = useCallback(() => {
    if (!imageRef.current || !canvasRef.current || !cropArea || !containerRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imageRef.current
    const containerRect = containerRef.current.getBoundingClientRect()

    const scaleX = img.width / containerRect.width
    const scaleY = img.height / containerRect.height

    const realCrop = {
      x: cropArea.x * scaleX,
      y: cropArea.y * scaleY,
      width: cropArea.width * scaleX,
      height: cropArea.height * scaleY
    }

    canvas.width = realCrop.width
    canvas.height = realCrop.height
    ctx.drawImage(
      img,
      realCrop.x, realCrop.y, realCrop.width, realCrop.height,
      0, 0, realCrop.width, realCrop.height
    )

    const link = document.createElement('a')
    link.download = `${fileName}-cropped.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [cropArea, fileName])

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
            <label className="block text-sm font-medium mb-2">Aspect Ratio</label>
            <div className="flex flex-wrap gap-2">
              {ASPECT_RATIOS.map((ar) => (
                <Button
                  key={ar.name}
                  variant={aspectRatio === ar.ratio ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setAspectRatio(ar.ratio)}
                >
                  {ar.name}
                </Button>
              ))}
            </div>
          </div>

          <div
            ref={containerRef}
            className="relative border rounded-lg overflow-hidden dark:border-gray-700 cursor-crosshair"
            style={{ maxHeight: '400px' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <img
              src={image}
              alt="Crop preview"
              className="w-full h-auto"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
              draggable={false}
            />
            {cropArea && cropArea.width > 0 && cropArea.height > 0 && (
              <div
                className="absolute border-2 border-white bg-black/30"
                style={{
                  left: cropArea.x,
                  top: cropArea.y,
                  width: cropArea.width,
                  height: cropArea.height,
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)'
                }}
              />
            )}
          </div>

          {cropArea && cropArea.width > 10 && cropArea.height > 10 && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Selection: {Math.round(cropArea.width)} × {Math.round(cropArea.height)} px
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={cropImage} disabled={!cropArea || cropArea.width < 10 || cropArea.height < 10} className="flex-1">
              Crop & Download
            </Button>
            <Button variant="outline" onClick={() => {
              setImage(null)
              setCropArea(null)
            }}>Clear</Button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
