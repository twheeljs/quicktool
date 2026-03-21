import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageCropper as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-cropper',
    name: 'Image Cropper',
    description: 'Crop images to custom dimensions with a visual selection tool',
    category: 'image',
    keywords: ['image', 'crop', 'cut', 'trim', 'selection']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Image Cropper lets you visually select and crop any part of an image. Draw a selection
        rectangle and download only the area you need. Perfect for profile pictures, thumbnails,
        and removing unwanted borders.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Visual drag-to-select cropping</li>
        <li>Preset aspect ratios (1:1, 16:9, 4:3, etc.)</li>
        <li>Custom width and height input</li>
        <li>Real-time preview</li>
        <li>Supports all common image formats</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image</li>
        <li>Draw a selection rectangle on the image, or use preset aspect ratios</li>
        <li>Adjust the selection as needed</li>
        <li>Click crop and download the result</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>How do I crop to a specific aspect ratio?</strong></p>
        <p>Select a preset ratio like 1:1 (square) or 16:9 (widescreen) before drawing your selection. The crop area will maintain that ratio.</p>
      </div>
      <div>
        <p><strong>Can I undo a crop?</strong></p>
        <p>Re-upload the original image to start over. The tool doesn&apos;t modify your original file.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/image-resizer">Image Resizer</a> — resize images to custom dimensions</li>
      <li><a className="underline" href="/tools/image-rotator">Image Rotator</a> — rotate images by any angle</li>
      <li><a className="underline" href="/tools/png-to-jpg">PNG to JPG</a> — convert PNG to JPG format</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageCropper
export { Description, HowTo, FAQ, Related }

function ImageCropper() {
  return <ToolClient />
}
