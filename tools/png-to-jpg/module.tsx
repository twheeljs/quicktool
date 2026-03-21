import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { PngToJpg as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    description: 'Convert PNG images to JPG format with adjustable quality',
    category: 'image',
    keywords: ['png', 'jpg', 'jpeg', 'convert', 'image']
  }
}

function Description() {
  return (
    <div>
      <p>
        Convert PNG images to JPG format. JPG files are typically smaller than PNG, making them ideal
        for photos and web use. Transparent areas will be filled with a background color.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Adjustable quality settings</li>
        <li>Custom background color for transparent areas</li>
        <li>Batch conversion support</li>
        <li>Instant preview</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload a PNG image</li>
        <li>Set the background color (for transparent areas)</li>
        <li>Adjust quality if needed</li>
        <li>Download the JPG file</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>Why convert PNG to JPG?</strong></p>
        <p>JPG files are typically much smaller than PNG, especially for photos. Use JPG when you don&apos;t need transparency.</p>
      </div>
      <div>
        <p><strong>What happens to transparency?</strong></p>
        <p>JPG does not support transparency. Transparent areas will be filled with the background color you choose (white by default).</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/jpg-to-png">JPG to PNG</a> — convert JPG to PNG</li>
      <li><a className="underline" href="/tools/image-compressor">Image Compressor</a> — reduce image file size</li>
      <li><a className="underline" href="/tools/image-format-converter">Image Format Converter</a> — convert between all formats</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = PngToJpg
export { Description, HowTo, FAQ, Related }

function PngToJpg() {
  return <ToolClient />
}
