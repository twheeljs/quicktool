import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Notable changes and updates to QuickTool.',
  alternates: { canonical: '/changelog' },
}

const entries = [
  { date: '2026-03-08', items: [
    'Brand icon and global SEO metadata added',
    'Accessibility and header search improvements',
    'Privacy Policy and Terms updated',
  ]},
]

export default function ChangelogPage() {
  return (
    <div className="prose prose-sm prose-gray dark:prose-invert">
      <h1>Changelog</h1>
      <p>Highlights of recent updates.</p>
      <div className="space-y-6">
        {entries.map((e) => (
          <div key={e.date}>
            <div className="text-sm text-gray-600 dark:text-gray-400">{e.date}</div>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              {e.items.map((i) => (<li key={i}>{i}</li>))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
