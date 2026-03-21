import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { JpgToPng as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    description: 'Convert JPG images to PNG format with full quality preservation',
    category: 'image',
    keywords: ['jpg', 'jpeg', 'png', 'convert', 'image']
  }
}

function Description() {
  return (
    <div>
      <p>
        Convert JPG images to PNG format. PNG is a lossless format, perfect for images that need
        to be edited multiple times or when you need transparency support.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Lossless conversion</li>
        <li>Full quality preservation</li>
        <li>Add transparency support</li>
        <li>Batch conversion support</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload a JPG image</li>
        <li>Click convert to PNG</li>
        <li>Download the PNG file</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>Why convert JPG to PNG?</strong></p>
        <p>PNG is lossless and supports transparency. Use PNG when you need to edit images multiple times or add transparent backgrounds.</p>
      </div>
      <div>
        <p><strong>Will the file size increase?</strong></p>
        <p>Yes, PNG files are typically larger than JPG because they use lossless compression. The trade-off is perfect quality preservation.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/png-to-jpg">PNG to JPG</a> — convert PNG to JPG</li>
      <li><a className="underline" href="/tools/image-format-converter">Image Format Converter</a> — convert between all formats</li>
      <li><a className="underline" href="/tools/image-compressor">Image Compressor</a> — reduce image file size</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = JpgToPng
export { Description, HowTo, FAQ, Related }

function JpgToPng() {
  return <ToolClient />
}
