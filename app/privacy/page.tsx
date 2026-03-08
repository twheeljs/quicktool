import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how QuickTool handles your data and privacy.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <div className="prose prose-sm prose-gray dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>Last updated: {new Date('3/8/2026').toLocaleDateString()}</p>
      <p>
        QuickTool prioritizes privacy and keeps processing on your device whenever possible. Unless a tool clearly states
        a need to call an API, your inputs never leave your browser.
      </p>

      <h2>Data Processing</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Local‑only by default: most tools run entirely in your browser.</li>
        <li>Ephemeral requests: if a tool must contact a service (e.g., to fetch schemas), requests are transient and not stored by QuickTool.</li>
      </ul>

      <h2>Storage & Cookies</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Preferences like theme and recent inputs may be saved in <code>localStorage</code> on your device.</li>
        <li>We do not set tracking cookies. Any cookies required by hosting or CDNs are subject to their policies.</li>
      </ul>

      <h2>Analytics & Logs</h2>
      <p>
        We may use lightweight, privacy‑respecting analytics to understand aggregate usage (page views, feature usage)
        without collecting personal identifiers. Web server logs may include IP addresses for basic operations and
        security; these are retained for a limited time and then deleted.
      </p>

      <h2>Third‑Party Links</h2>
      <p>
        QuickTool may link to third‑party websites. We are not responsible for their content or privacy practices.
        Review their policies before providing any information.
      </p>

      <h2>Children&rsquo;s Privacy</h2>
      <p>
        QuickTool is not directed to children under the age of 13 and we do not knowingly collect personal information from children.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be highlighted on this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or concerns? Email us at <a className="hover:underline" href="mailto:xminimalistcreativehub@gmail.com">xminimalistcreativehub@gmail.com</a>.
      </p>
    </div>
  )
}
