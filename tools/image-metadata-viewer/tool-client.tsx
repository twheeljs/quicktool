'use client'

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'

interface ImageMetadata {
  fileName: string
  fileSize: number
  fileType: string
  width: number
  height: number
  aspectRatio: string
  megapixels: string
  exif?: {
    Make?: string
    Model?: string
    DateTime?: string
    ExposureTime?: string
    FNumber?: string
    ISOSpeedRatings?: string
    FocalLength?: string
    GPSLatitude?: number[]
    GPSLongitude?: number[]
    Software?: string
    Orientation?: number
  }
}

export function ImageMetadataViewer() {
  const [metadata, setMetadata] = useState<ImageMetadata | null>(null)
  const [image, setImage] = useState<string | null>(null)
  const [rawExif, setRawExif] = useState<Record<string, unknown> | null>(null)

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const convertDMSToDD = (dms: number[], ref: string) => {
    const degrees = dms[0] + dms[1] / 60 + dms[2] / 3600
    return ref === 'S' || ref === 'W' ? -degrees : degrees
  }

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImage(result)

      const img = new Image()
      img.onload = async () => {
        const basicInfo: ImageMetadata = {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          width: img.width,
          height: img.height,
          aspectRatio: (img.width / img.height).toFixed(2),
          megapixels: ((img.width * img.height) / 1000000).toFixed(2)
        }

        // Try to read EXIF data
        try {
          const exifData = await extractExif(result)
          if (exifData) {
            basicInfo.exif = exifData
            setRawExif(exifData as unknown as Record<string, unknown>)
          }
        } catch {
          // EXIF not available
        }

        setMetadata(basicInfo)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }, [])

  // Simple EXIF extraction from JPEG
  const extractExif = async (dataUrl: string): Promise<Record<string, unknown> | null> => {
    return new Promise((resolve) => {
      try {
        // Basic EXIF parsing would require a library like exif-js
        // For now, we'll return null and show basic info only
        resolve(null)
      } catch {
        resolve(null)
      }
    })
  }

  const copyToClipboard = useCallback(() => {
    if (!metadata) return
    const text = JSON.stringify({ ...metadata, exif: rawExif }, null, 2)
    navigator.clipboard.writeText(text)
  }, [metadata, rawExif])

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
            <p className="text-sm">View metadata from any image</p>
          </div>
        </label>
      </div>

      {image && metadata && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 dark:border-gray-700">
              <img src={image} alt="Preview" className="max-w-full h-auto rounded" style={{ maxHeight: '200px' }} />
            </div>
            <div className="border rounded-lg p-4 dark:border-gray-700 space-y-2">
              <h3 className="font-semibold">Basic Info</h3>
              <div className="text-sm space-y-1">
                <p><span className="text-gray-600 dark:text-gray-400">File:</span> {metadata.fileName}</p>
                <p><span className="text-gray-600 dark:text-gray-400">Size:</span> {formatBytes(metadata.fileSize)}</p>
                <p><span className="text-gray-600 dark:text-gray-400">Type:</span> {metadata.fileType}</p>
                <p><span className="text-gray-600 dark:text-gray-400">Dimensions:</span> {metadata.width} × {metadata.height}</p>
                <p><span className="text-gray-600 dark:text-gray-400">Aspect Ratio:</span> {metadata.aspectRatio}</p>
                <p><span className="text-gray-600 dark:text-gray-400">Megapixels:</span> {metadata.megapixels} MP</p>
              </div>
            </div>
          </div>

          {metadata.exif && Object.keys(metadata.exif).length > 0 && (
            <div className="border rounded-lg p-4 dark:border-gray-700 space-y-2">
              <h3 className="font-semibold">EXIF Data</h3>
              <div className="text-sm space-y-1">
                {metadata.exif.Make && <p><span className="text-gray-600 dark:text-gray-400">Camera:</span> {metadata.exif.Make} {metadata.exif.Model}</p>}
                {metadata.exif.DateTime && <p><span className="text-gray-600 dark:text-gray-400">Date:</span> {metadata.exif.DateTime}</p>}
                {metadata.exif.ExposureTime && <p><span className="text-gray-600 dark:text-gray-400">Exposure:</span> {metadata.exif.ExposureTime}s</p>}
                {metadata.exif.FNumber && <p><span className="text-gray-600 dark:text-gray-400">Aperture:</span> f/{metadata.exif.FNumber}</p>}
                {metadata.exif.ISOSpeedRatings && <p><span className="text-gray-600 dark:text-gray-400">ISO:</span> {metadata.exif.ISOSpeedRatings}</p>}
                {metadata.exif.FocalLength && <p><span className="text-gray-600 dark:text-gray-400">Focal Length:</span> {metadata.exif.FocalLength}mm</p>}
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={copyToClipboard} variant="outline" className="flex-1">Copy Metadata (JSON)</Button>
            <Button variant="outline" onClick={() => {
              setImage(null)
              setMetadata(null)
              setRawExif(null)
            }}>Clear</Button>
          </div>
        </div>
      )}
    </div>
  )
}
