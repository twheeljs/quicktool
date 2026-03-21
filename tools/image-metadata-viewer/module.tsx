import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ImageMetadataViewer as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'image-metadata-viewer',
    name: 'Image Metadata Viewer',
    description: 'View EXIF and other metadata from image files',
    category: 'image',
    keywords: ['image', 'metadata', 'exif', 'info', 'properties']
  }
}

function Description() {
  return (
    <div>
      <p>
        Extract and display metadata from image files, including EXIF data from photos taken with
        cameras and phones. See camera settings, GPS coordinates, dates, and more.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>View EXIF data (camera, lens, settings)</li>
        <li>GPS coordinates extraction</li>
        <li>Date and time information</li>
        <li>Image dimensions and file size</li>
        <li>Color profile information</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Upload an image file</li>
        <li>View the extracted metadata</li>
        <li>Click on GPS coordinates to view location on map</li>
        <li>Copy metadata to clipboard if needed</li>
      </ol>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div>
        <p><strong>What types of metadata are extracted?</strong></p>
        <p>EXIF data (camera model, settings, date), GPS coordinates, image dimensions, color depth, compression info, and file properties.</p>
      </div>
      <div>
        <p><strong>Why might some images have no EXIF data?</strong></p>
        <p>Images edited or exported from some apps may have EXIF data stripped. WebP and GIF formats typically don&apos;t contain EXIF.</p>
      </div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm space-y-1">
      <li><a className="underline" href="/tools/image-resizer">Image Resizer</a> — resize images to custom dimensions</li>
      <li><a className="underline" href="/tools/image-compressor">Image Compressor</a> — reduce image file size</li>
      <li><a className="underline" href="/tools/image-format-converter">Image Format Converter</a> — convert between formats</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ImageMetadataViewer
export { Description, HowTo, FAQ, Related }

function ImageMetadataViewer() {
  return <ToolClient />
}
