import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { UtmBuilder as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'utm-builder',
    name: 'UTM Builder',
    description: 'Build UTM tracking URLs',
    category: 'seo',
    keywords: ['utm', 'tracking', 'url', 'analytics', 'marketing']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Build UTM (Urchin Tracking Module) URLs for your marketing campaigns.
        Track the effectiveness of your campaigns in Google Analytics and other
        analytics platforms by adding properly formatted UTM parameters.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Visual UTM parameter builder</li>
        <li>Required and optional parameter support</li>
        <li>Real-time URL preview</li>
        <li>Copy and short URL ready</li>
        <li>Save templates for reuse</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Enter your destination URL.</li>
        <li>Fill in UTM parameters (source, medium, campaign are required).</li>
        <li>Optionally add term and content parameters.</li>
        <li>Copy the generated tracking URL.</li>
        <li>Use it in your marketing campaigns.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example</h3>
      <p>Parameters:</p>
      <ul className="list-disc pl-5 text-sm">
        <li>Source: newsletter</li>
        <li>Medium: email</li>
        <li>Campaign: summer_sale</li>
      </ul>
      <p className="mt-2">Generated URL:</p>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`https://example.com?utm_source=newsletter&utm_medium=email&utm_campaign=summer_sale`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What is UTM source?</strong></p><p>The platform where traffic originates (google, facebook, newsletter, etc.).</p></div>
      <div><p><strong>What is UTM medium?</strong></p><p>The marketing medium (cpc, email, social, organic, referral, etc.).</p></div>
      <div><p><strong>What is UTM campaign?</strong></p><p>The specific campaign name for tracking (summer_sale, product_launch, etc.).</p></div>
      <div><p><strong>Are UTM parameters case-sensitive?</strong></p><p>Yes, use lowercase consistently for accurate tracking in analytics.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/url-parser">URL Parser</a> - analyze URL components.</li>
      <li><a className="underline" href="/tools/query-string-builder">Query String Builder</a> - build query strings.</li>
      <li><a className="underline" href="/tools/url-encoder">URL Encoder</a> - encode URL parameters.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
