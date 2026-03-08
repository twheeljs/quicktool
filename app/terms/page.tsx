import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using QuickTool.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <div className="prose prose-sm prose-gray dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>Last updated: {new Date('3/8/2026').toLocaleDateString()}</p>

      <h2>1. Agreement to Terms</h2>
      <p>
        By accessing or using QuickTool, you agree to be bound by these Terms. If you do not agree, do not use the service.
      </p>

      <h2>2. Use of the Service</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>You are responsible for your use of the tools and the content you process.</li>
        <li>Do not use QuickTool to violate laws, infringe intellectual property, or distribute harmful content.</li>
        <li>Avoid submitting sensitive or personal data unless you understand how a tool handles it (see Privacy Policy).</li>
      </ul>

      <h2>3. Intellectual Property</h2>
      <p>
        QuickTool and its content (excluding user content) are protected by copyright and other laws. You may not copy,
        modify, or distribute any part of the service without permission.
      </p>

      <h2>4. Disclaimer</h2>
      <p>
        The service is provided on an <em>&ldquo;as is&rdquo;</em> and <em>&ldquo;as available&rdquo;</em> basis without warranties of any kind,
        express or implied, including merchantability, fitness for a particular purpose, and non‑infringement.
      </p>

      <h2>5. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, QuickTool and its contributors will not be liable for any indirect,
        incidental, special, consequential, or punitive damages, or any loss of data or profits arising from your use of the service.
      </p>

      <h2>6. Availability and Changes</h2>
      <p>
        We may add, modify, or discontinue features at any time without notice. Continued use after changes constitutes acceptance.
      </p>

      <h2>7. Governing Law</h2>
      <p>
        These Terms are governed by applicable law in your jurisdiction, without regard to conflict‑of‑law principles.
      </p>

      <h2>8. Contact</h2>
      <p>
        For questions regarding these Terms, contact us at <a className="hover:underline" href="mailto:xminimalistcreativehub@gmail.com">xminimalistcreativehub@gmail.com</a>.
      </p>
    </div>
  )
}
