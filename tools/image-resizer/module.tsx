import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageResizer as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize images to custom dimensions while maintaining aspect ratio',
    category: 'image',
    keywords: ['image', 'resize', 'scale', 'dimensions', 'pixels']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Image Resizer tool allows you to resize any image to your desired dimensions. Upload an image,
        specify the new width and height, and download the resized result. All processing happens locally
        in your browser for maximum privacy.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Custom width and height controls</li>
        <li>Lock aspect ratio to prevent distortion</li>
        <li>Supports PNG, JPG, WebP, and GIF formats</li>
        <li>Preset sizes for common use cases (social media, avatars)</li>
        <li>Real-time preview of dimensions</li>
        <li>Download in original or different format</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Click &quot;Upload Image&quot; or drag and drop an image file</li>
        <li>Enter your desired width and height, or use the preset sizes</li>
        <li>Toggle &quot;Lock aspect ratio&quot; to maintain proportions</li>
        <li>Preview the result in real-time</li>
        <li>Click &quot;Download&quot; to save the resized image</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>What image formats are supported?</strong></p>
        <p>PNG, JPG, WebP, and GIF formats are supported. You can also convert between formats during download.</p>
      </div>
      <div>
        <p><strong>Is my image uploaded to a server?</strong></p>
        <p>No. All image processing happens locally in your browser using the Canvas API. Your images never leave your device.</p>
      </div>
      <div>
        <p><strong>What does &quot;lock aspect ratio&quot; mean?</strong></p>
        <p>When enabled, changing one dimension automatically adjusts the other to maintain the original proportions, preventing image distortion.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/image-compressor">Image Compressor</a> — reduce image file size</li>
      <li><a className="underline" href="/tools/image-cropper">Image Cropper</a> — crop images to specific areas</li>
      <li><a className="underline" href="/tools/png-to-jpg">PNG to JPG</a> — convert PNG to JPG format</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageResizer
export { Description, HowTo, FAQ, Related }

function ImageResizer() {
  return <ToolClient />
}
