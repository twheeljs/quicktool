import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { FileHashGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'file-hash-generator',
    name: 'File Hash Generator',
    description: 'Generate hash values for files',
    category: 'crypto',
    keywords: ['file', 'hash', 'md5', 'sha256', 'checksum']
  }
}

function Description() {
  return (
    <div>
      <p>
        The File Hash Generator computes hash values for files using MD5, SHA-1, SHA-256, and SHA-512 algorithms. Perfect for verifying file integrity and authenticity.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Multiple hash algorithms</li>
        <li>Drag and drop file upload</li>
        <li>Large file support</li>
        <li>One-click copy</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Download verification</li>
        <li>File integrity checking</li>
        <li>Duplicate file detection</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> Files are processed locally in your browser and never uploaded.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Select or drop a file.</li>
        <li>Hashes are computed automatically.</li>
        <li>Copy any hash value.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example: Document Hash</h3>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`File: document.pdf
MD5: d41d8cd98f00b204e9800998ecf8427e
SHA-256: e3b0c44298fc1c149afbf4c8996fb924...`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Can it handle large files?</strong></p><p>Yes, files are processed in chunks. Very large files may take time.</p></div>
      <div><p><strong>Which hash should I use?</strong></p><p>SHA-256 is recommended for security. MD5 is faster but less secure.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — text-based SHA-256.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = FileHashGenerator
function FileHashGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
