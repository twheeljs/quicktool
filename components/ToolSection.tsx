import type { ReactNode } from 'react'

export function ToolSection({ title, children, prose = true }: { title: string; children: ReactNode; prose?: boolean }) {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <div className={prose ? 'prose max-w-none' : undefined}>{children}</div>
    </section>
  )
}

