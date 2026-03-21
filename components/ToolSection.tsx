import type { ReactNode } from 'react'

export function ToolSection({ id, title, children, prose = true }: { id?: string; title: string; children: ReactNode; prose?: boolean }) {
  const sectionId = id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return (
    <section className="mb-8" id={sectionId}>
      <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
        <a href={`#${sectionId}`} className="no-underline hover:underline">
          {title}
        </a>
      </h2>
      {/* <div>{children}</div> */}
      {prose ? (
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-4">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {children}
          </div>
        </div>
      ) : (
        <div>{children}</div>
      )}
    </section>
  )
}
