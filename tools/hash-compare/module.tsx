import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { HashCompare as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'hash-compare',
    name: 'Hash Compare',
    description: 'Compare two hash values for equality',
    category: 'crypto',
    keywords: ['hash', 'compare', 'verify', 'match']
  }
}

function Description() {
  return (
    <div>
      <p>
        The Hash Compare tool helps you compare two hash values to check if they match. This is useful for verifying file integrity, password hashes, or any other hash comparison needs. The comparison is case-insensitive and ignores whitespace differences.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Compare two hash values for equality</li>
        <li>Case-insensitive comparison</li>
        <li>Whitespace trimming</li>
        <li>Visual match/mismatch indicator</li>
        <li>Support for any hash format</li>
        <li>Quick copy/paste workflow</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Common use cases</h3>
      <ul className="list-disc pl-5">
        <li>Verifying file download integrity</li>
        <li>Checking password hashes</li>
        <li>Comparing checksums</li>
        <li>Validating data transfers</li>
        <li>Debugging hash-related issues</li>
      </ul>
      <p className="mt-4"><strong>Privacy &amp; security:</strong> All comparison happens locally in your browser. No data is transmitted.</p>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste the first hash value in the left field.</li>
        <li>Paste the second hash value in the right field.</li>
        <li>The comparison happens automatically.</li>
        <li>See the result showing match or mismatch.</li>
      </ol>
      <h3 className="mt-4 text-base font-semibold">Tips</h3>
      <ul className="list-disc pl-5">
        <li>The comparison ignores case (uppercase/lowercase).</li>
        <li>Leading and trailing whitespace is trimmed.</li>
        <li>Use hash generators to create values to compare.</li>
        <li>Character-by-character differences are highlighted.</li>
        <li>Use <a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> to create hashes to compare.</li>
      </ul>
      <h3 className="mt-4 text-base font-semibold">Troubleshooting</h3>
      <ul className="list-disc pl-5">
        <li><strong>Hashes don&apos;t match but should</strong> → Check for hidden characters or different encodings.</li>
        <li><strong>Extra spaces causing mismatch</strong> → The tool trims whitespace automatically.</li>
      </ul>
    </div>
  )
}

function Example() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Example 1: Matching Hashes</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Hash 1: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e
Hash 2: A591A6D40BF420404A011733CFB7B190D62C65BF0BCDA32B57B277D9AD9F146E`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm text-green-600 dark:text-green-400">{`✓ HASHES MATCH`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Case differences are ignored in comparison.</p>
      </div>
      <div>
        <h3 className="text-base font-semibold">Example 2: Mismatching Hashes</h3>
        <p>Input:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Hash 1: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e
Hash 2: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146f`}</pre>
        <p>Output:</p>
        <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm text-red-600 dark:text-red-400">{`✗ HASHES DO NOT MATCH`}</pre>
        <p className="text-sm text-gray-700 dark:text-gray-300">Even a single character difference causes mismatch.</p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>Is the comparison case-sensitive?</strong></p><p>No, the comparison ignores case. ABC and abc are treated as equal.</p></div>
      <div><p><strong>What hash formats are supported?</strong></p><p>Any text format works. MD5, SHA-1, SHA-256, SHA-512, or custom hashes are all supported.</p></div>
      <div><p><strong>Why do my hashes not match?</strong></p><p>Check for hidden characters, different encodings, or whitespace differences. The tool highlights character differences.</p></div>
      <div><p><strong>Can I compare file checksums?</strong></p><p>Yes, paste any checksum value. The tool works with any hash format.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/sha256-generator">SHA-256 Generator</a> — generate SHA-256 hashes.</li>
      <li><a className="underline" href="/tools/md5-generator">MD5 Generator</a> — generate MD5 hashes.</li>
      <li><a className="underline" href="/tools/file-hash-generator">File Hash Generator</a> — generate hashes from files.</li>
      <li><a className="underline" href="/tools/checksum-generator">Checksum Generator</a> — generate checksums.</li>
    </ul>
  )
}

export const Tool: ToolModule['Tool'] = HashCompare
function HashCompare() { return <ToolClient /> }

export { Description, HowTo, Example, FAQ, Related }
