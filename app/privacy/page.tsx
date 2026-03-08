import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy • ToolHub',
  description: 'Learn how ToolHub handles your data and privacy.',
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl space-y-4">
      <h1>Privacy Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      <p>
        ToolHub is designed to run as much as possible in your browser. Unless a tool explicitly states otherwise,
        inputs are processed locally and are not sent to a server. We do not collect personal data beyond what is
        necessary to operate the website.
      </p>
      <h2>What We Store</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Non‑identifying usage information for performance and reliability, if analytics are enabled.</li>
        <li>Optional local preferences (e.g., theme, recent inputs) saved in your browser&rsquo;s localStorage.</li>
      </ul>
      <h2>Your Choices</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>You can clear your browser data at any time to remove locally stored preferences.</li>
        <li>Do not input secrets or sensitive information you do not wish to keep on your device.</li>
      </ul>
      <h2>Contact</h2>
      <p>
        Questions about this policy? Open an issue on our GitHub repository or contact the maintainers via the project page.
      </p>
    </div>
  )
}
