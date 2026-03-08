import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Common questions about QuickTool and how it works.',
  alternates: { canonical: '/faq' },
}

export default function FAQPage() {
  return (
    <div className="prose prose-sm prose-gray dark:prose-invert">
      <h1>Frequently Asked Questions</h1>
      <h2>1. Does QuickTool send my data to a server?</h2>
      <p>
        Most tools run entirely in your browser. If a feature needs a network request, we make that clear in the tool&rsquo;s description.
      </p>
      <h2>2. Is my data stored?</h2>
      <p>
        By default, inputs are not uploaded. Some tools store optional preferences in your browser&rsquo;s localStorage.
      </p>
      <h2>3. Which browsers are supported?</h2>
      <p>
        Recent versions of Chrome, Edge, Firefox, and Safari. If you see an issue, please report it.
      </p>
      <h2>4. How can I report a bug or request a feature?</h2>
      <p>
        Use the <a className="hover:underline" href="/report-issue">Report an Issue</a> page to email us with details, screenshots, and steps to reproduce.
      </p>
    </div>
  )
}
