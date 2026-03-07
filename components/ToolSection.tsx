import type { ReactNode } from 'react'

export function ToolSection({ id, title, children, prose = true }: { id?: string; title: string; children: ReactNode; prose?: boolean }) {
  const sectionId = id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return (
    <section className="mb-8" id={sectionId}>
      <h2 className="text-lg font-semibold mb-2">
        <a href={`#${sectionId}`} className="no-underline hover:underline">{title}</a>
      </h2>
      <div className={prose ? 'prose max-w-none' : undefined}>{children}</div>
    </section>
  )
}
