import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service • ToolHub',
  description: 'Read the terms and conditions for using ToolHub.',
}

export default function TermsPage() {
  return (
    <div className="max-w-3xl space-y-4">
      <h1>Terms of Service</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      <p>
        By using ToolHub, you agree to use the tools responsibly and in compliance with applicable laws. The tools are provided
        &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any damages arising from the use of this site.
      </p>
      <h2>Acceptable Use</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Do not use ToolHub to process unlawful content or violate intellectual property rights.</li>
        <li>Avoid submitting sensitive data unless you understand the tool&rsquo;s behavior and storage model.</li>
      </ul>
      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the site after changes indicates acceptance.
      </p>
    </div>
  )
}
