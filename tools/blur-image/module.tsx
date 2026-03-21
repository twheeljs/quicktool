import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { BlurImage as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'blur-image',
    name: 'Blur Image',
    description: 'Apply blur effect to images with adjustable intensity',
    category: 'image',
    keywords: ['image', 'blur', 'effect', 'filter', 'gaussian']
  }
}

function Description() {
  return (
    <div>
      <p>
        Apply a blur effect to your images with adjustable intensity. Perfect for creating
        privacy-friendly images, background effects, or artistic blur. All processing happens
        locally in your browser.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Adjustable blur intensity (0-100)</li>
        <li>Real-time preview</li>
        <li>Supports all common image formats</li>
        <li>PNG output with transparency support</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image</li>
        <li>Adjust the blur intensity using the slider</li>
        <li>Preview the result in real-time</li>
        <li>Download the blurred image</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>How does the blur effect work?</strong></p>
        <p>The tool uses Gaussian blur algorithm to smooth out image details. Higher values create more blur.</p>
      </div>
      <div>
        <p><strong>Can I blur only part of an image?</strong></p>
        <p>Currently, the blur is applied to the entire image. For partial blur, use an image editor with selection tools.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/grayscale-image">Grayscale Image</a> — convert images to grayscale</li>
      <li><a className="underline" href="/tools/image-cropper">Image Cropper</a> — crop images to specific areas</li>
      <li><a className="underline" href="/tools/image-resizer">Image Resizer</a> — resize images to custom dimensions</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = BlurImage
export { Description, HowTo, FAQ, Related }

function BlurImage() {
  return <ToolClient />
}
