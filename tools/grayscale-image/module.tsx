import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { GrayscaleImage as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'grayscale-image',
    name: 'Grayscale Image',
    description: 'Convert images to grayscale (black and white)',
    category: 'image',
    keywords: ['image', 'grayscale', 'black and white', 'monochrome', 'convert']
  }
}

function Description() {
  return (
    <div>
      <p>
        Convert any image to grayscale (black and white). Perfect for artistic effects,
        document scanning, or reducing visual complexity. All processing happens locally
        in your browser.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Instant grayscale conversion</li>
        <li>Adjustable intensity</li>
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
        <li>Adjust the grayscale intensity if needed</li>
        <li>Preview the result</li>
        <li>Download the grayscale image</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>What is grayscale conversion?</strong></p>
        <p>Grayscale converts all colors to shades of gray, removing color information while preserving brightness.</p>
      </div>
      <div>
        <p><strong>Can I partially apply the effect?</strong></p>
        <p>Yes, use the intensity slider to blend between full color and grayscale.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/blur-image">Blur Image</a> — apply blur effect to images</li>
      <li><a className="underline" href="/tools/image-format-converter">Image Format Converter</a> — convert between formats</li>
      <li><a className="underline" href="/tools/image-cropper">Image Cropper</a> — crop images to specific areas</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = GrayscaleImage
export { Description, HowTo, FAQ, Related }

function GrayscaleImage() {
  return <ToolClient />
}
