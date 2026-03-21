import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageRotator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-rotator',
    name: 'Image Rotator',
    description: 'Rotate images by any angle or flip them horizontally/vertically',
    category: 'image',
    keywords: ['image', 'rotate', 'flip', 'turn', 'angle']
  }
}

function Description() {
  return (
    <div>
      <p>
        Rotate images by any custom angle or use quick rotation presets (90°, 180°, 270°).
        Also supports horizontal and vertical flipping. Perfect for correcting photo orientation.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Rotate by custom angle (0-360°)</li>
        <li>Quick rotate buttons (90°, 180°, 270°)</li>
        <li>Flip horizontal and vertical</li>
        <li>Real-time preview</li>
        <li>Background color for rotated edges</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image</li>
        <li>Use quick rotate buttons or enter a custom angle</li>
        <li>Optionally flip the image</li>
        <li>Download the rotated image</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>What happens to the image corners when rotated?</strong></p>
        <p>The canvas expands to fit the rotated image. Empty corners are filled with a background color (transparent or custom color).</p>
      </div>
      <div>
        <p><strong>Can I rotate and flip at the same time?</strong></p>
        <p>Yes. Apply both rotation and flip operations, then download the result.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/image-cropper">Image Cropper</a> — crop images to specific areas</li>
      <li><a className="underline" href="/tools/image-resizer">Image Resizer</a> — resize images to custom dimensions</li>
      <li><a className="underline" href="/tools/blur-image">Blur Image</a> — apply blur effect to images</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageRotator
export { Description, HowTo, FAQ, Related }

function ImageRotator() {
  return <ToolClient />
}
