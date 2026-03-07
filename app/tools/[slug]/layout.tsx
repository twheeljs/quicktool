import { notFound } from 'next/navigation'
import { loadToolModule } from '@/lib/tools/loaders'
import { getToolBySlug } from '@/lib/tools/registry'
import { toolMetadata } from '@/lib/seo'
import { ToolSection } from '@/components/ToolSection'

type Props = { children: React.ReactNode; params: { slug: string } }

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const item = getToolBySlug(params.slug)
  if (!item) return {}
  const mod = await loadToolModule(params.slug)
  if (!mod) return {}
  const meta = mod.getMetadata()
  return toolMetadata(meta)
}

export default async function ToolSegmentLayout({ children, params }: Props) {
  const item = getToolBySlug(params.slug)
  if (!item) notFound()
  const mod = await loadToolModule(params.slug)
  if (!mod) notFound()

  const { Description, HowTo, Example, FAQ, Related, getMetadata } = mod
  const meta = getMetadata()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">{meta.name}</h1>
        {meta.description ? <p className="text-gray-600 mb-4">{meta.description}</p> : null}

        <ToolSection title="Tool UI" prose={false}>{children}</ToolSection>

        {([
          { title: 'Description', Node: Description },
          { title: 'How to Use', Node: HowTo },
          { title: 'Example', Node: Example },
          { title: 'FAQ', Node: FAQ },
        ] as const)
          .filter((s) => s.Node)
          .map((s) => {
            const Comp = s.Node as React.ComponentType
            return (
              <ToolSection key={s.title} title={s.title}>
                <Comp />
              </ToolSection>
            )
          })}
      </div>
      <aside className="space-y-3 hidden lg:block">
        {Related ? <Related /> : null}
      </aside>
    </div>
  )
}
