import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ChecksumGenerator as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'checksum-generator',
    name: 'Checksum Generator',
    description: 'Generate checksums for data verification',
    category: 'crypto',
    keywords: ['checksum', 'crc', 'verification', 'integrity']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Checksum Generator creates checksum values for data integrity verification. Generate CRC, Adler-32, and other checksum formats to verify data hasn&apos;t been corrupted during transmission.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Multiple checksum algorithms</li>
        <li>Real-time calculation</li>
        <li>Copy to clipboard</li>
        <li>Data integrity verification</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>File download verification</li>
        <li>Data transfer integrity</li>
        <li>Error detection</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All processing happens locally in your browser.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter or paste your data.</li>
        <li>Select the checksum algorithm.</li>
        <li>View the generated checksum.</li>
        <li>Copy for verification purposes.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Hello World`}</pre>
        <p>Output (CRC32):</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`4a17b156`}</pre>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is a checksum?</strong></p><p>A checksum is a small-sized datum computed from data for detecting errors during transmission.</p></div>
      <div><p><strong>Checksum vs Hash?</strong></p><p>Checksums are simpler and faster, primarily for error detection. Hashes provide stronger guarantees for security.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/md5-generator">MD5 Generator</a> — MD5 hash generation.</li>
      <li><a className="underline" href="/tools/hash-compare">Hash Compare</a> — compare hash values.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = ChecksumGenerator
function ChecksumGenerator() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
