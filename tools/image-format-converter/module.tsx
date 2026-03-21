import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageFormatConverter as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-format-converter',
    name: 'Image Format Converter',
    description: 'Convert images between PNG, JPG, WebP, and GIF formats',
    category: 'image',
    keywords: ['image', 'convert', 'format', 'png', 'jpg', 'webp', 'gif']
  }
}

function Description() {
  return (
    <div>
      <p>
        Convert images between different formats quickly and easily. Support for PNG, JPG, WebP, and GIF
        formats. All conversion happens locally in your browser.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Convert to PNG, JPG, WebP, or GIF</li>
        <li>Quality adjustment for lossy formats</li>
        <li>Batch conversion support</li>
        <li>Preserve or remove transparency</li>
        <li>Preview before downloading</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image file</li>
        <li>Select the output format</li>
        <li>Adjust quality if needed (for JPG/WebP)</li>
        <li>Click convert and download the result</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>When should I use each format?</strong></p>
        <p><strong>PNG:</strong> Images with transparency, logos, screenshots. <strong>JPG:</strong> Photos and complex images. <strong>WebP:</strong> Best compression, modern websites. <strong>GIF:</strong> Simple animations.</p>
      </div>
      <div>
        <p><strong>Will converting PNG to JPG lose transparency?</strong></p>
        <p>Yes. JPG does not support transparency. Transparent areas will be filled with a background color (white by default).</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/png-to-jpg">PNG to JPG</a> — dedicated PNG to JPG converter</li>
      <li><a className="underline" href="/tools/jpg-to-png">JPG to PNG</a> — dedicated JPG to PNG converter</li>
      <li><a className="underline" href="/tools/image-compressor">Image Compressor</a> — reduce image file size</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageFormatConverter
export { Description, HowTo, FAQ, Related }

function ImageFormatConverter() {
  return <ToolClient />
}
