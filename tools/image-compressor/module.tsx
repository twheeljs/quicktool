import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageCompressor as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress images to reduce file size while maintaining quality',
    category: 'image',
    keywords: ['image', 'compress', 'optimize', 'reduce', 'file size']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Image Compressor reduces image file sizes by adjusting quality settings. This is useful for
        web optimization, email attachments, and saving storage space. All processing happens locally
        in your browser.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Adjustable quality slider (0-100%)</li>
        <li>Real-time file size preview</li>
        <li>Supports PNG, JPG, and WebP formats</li>
        <li>Convert to WebP for better compression</li>
        <li>Batch compression support</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image file</li>
        <li>Adjust the quality slider to find the right balance</li>
        <li>Compare original vs compressed file sizes</li>
        <li>Download the compressed image</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>How does compression work?</strong></p>
        <p>The tool uses lossy compression for JPG and WebP, which reduces file size by removing some image data. Lower quality means smaller files but more visible artifacts.</p>
      </div>
      <div>
        <p><strong>What format should I use?</strong></p>
        <p>WebP offers the best compression with good quality. Use JPG for photos and PNG for images with transparency.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/image-resizer">Image Resizer</a> — resize images to custom dimensions</li>
      <li><a className="underline" href="/tools/png-to-jpg">PNG to JPG</a> — convert PNG to JPG format</li>
      <li><a className="underline" href="/tools/image-format-converter">Image Format Converter</a> — convert between formats</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageCompressor
export { Description, HowTo, FAQ, Related }

function ImageCompressor() {
  return <ToolClient />
}
