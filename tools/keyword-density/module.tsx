import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { KeywordDensity as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'keyword-density',
    name: 'Keyword Density Checker',
    description: 'Check keyword density in your content',
    category: 'seo',
    keywords: ['keyword', 'density', 'seo', 'content', 'analysis']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Analyze your content to find keyword density, word frequency, and potential SEO issues.
        This tool helps you optimize your content by identifying overused keywords and ensuring
        a natural writing style that both readers and search engines will appreciate.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Word frequency analysis</li>
        <li>Keyword density percentage calculation</li>
        <li>One-word, two-word, and three-word phrase analysis</li>
        <li>Warnings for keyword stuffing</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your content into the text area.</li>
        <li>Optionally enter a target keyword to track its density.</li>
        <li>View word frequency and phrase analysis.</li>
        <li>Identify overused words and optimize your content.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Content:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-sm">{`Coffee is one of the most popular beverages worldwide. Many people enjoy coffee
in the morning. Coffee shops are found on almost every corner.`}</pre>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">The tool identifies that "coffee" appears 3 times with a density of 6%, which is within optimal range (1-3%).</p>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is ideal keyword density?</strong></p><p>Most SEO experts recommend 1-2% keyword density. Higher than 3% may appear as keyword stuffing.</p></div>
      <div><p><strong>Does keyword density affect ranking?</strong></p><p>Yes, but modern search engines focus more on relevance and natural writing. Avoid keyword stuffing.</p></div>
      <div><p><strong>Should I count stop words?</strong></p><p>Toggle the option to include or exclude common words like "the", "and", "is" from your analysis.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/word-counter">Word Counter</a> - count words and characters.</li>
      <li><a className="underline" href="/tools/serp-snippet-generator">SERP Snippet Generator</a> - generate SEO snippets.</li>
      <li><a className="underline" href="/tools/meta-tag-preview">Meta Tag Preview</a> - preview search appearance.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
