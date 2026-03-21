import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { loadToolModule } from '@/lib/tools/loaders'
import { getToolBySlug } from '@/lib/tools/registry'
import { toolMetadata, siteUrl } from '@/lib/seo'
import { ToolSection } from '@/components/ToolSection'

type Props = { children: React.ReactNode; params: { slug: string } }

// Cache the module load per request to avoid duplicate loads between generateMetadata and layout
const cachedLoadToolModule = cache(loadToolModule)
const cachedGetToolBySlug = cache(getToolBySlug)

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const item = cachedGetToolBySlug(params.slug)
  if (!item) return {}
  const mod = await cachedLoadToolModule(params.slug)
  if (!mod) return {}
  const meta = mod.getMetadata()
  return toolMetadata(meta)
}

export default async function ToolSegmentLayout({ children, params }: Props) {
  const item = cachedGetToolBySlug(params.slug)
  if (!item) notFound()
  const mod = await cachedLoadToolModule(params.slug)
  if (!mod) notFound()

  const { Description, HowTo, Example, FAQ, Related, getMetadata } = mod
  const meta = getMetadata()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: meta.name,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Web',
            description: meta.description,
            url: `${siteUrl}/tools/${meta.slug}`,
            offers: { '@type': 'Offer', price: '0' },
          }),
        }}
      />
      <div>
        <nav className="text-xs text-gray-600 dark:text-gray-400 mb-2" aria-label="Breadcrumbs">
          <ol className="flex items-center gap-1 flex-wrap">
            <li><Link className="hover:underline" href="/">Home</Link></li>
            <li>›</li>
            <li><Link className="hover:underline capitalize" href={`/categories/${meta.category}`}>{meta.category}</Link></li>
            <li>›</li>
            <li aria-current="page" className="text-gray-800 dark:text-gray-200">{meta.name}</li>
          </ol>
        </nav>
        <h1 className="text-2xl font-semibold mb-1 text-gray-900 dark:text-gray-100">{meta.name}</h1>
        {meta.description ? <p className="text-gray-600 dark:text-gray-300 mb-4">{meta.description}</p> : null}

        <ToolSection id="tool-ui" title="Start" prose={false}>{children}</ToolSection>

        {([
          { id: 'description', title: 'Description', Node: Description },
          { id: 'how-to-use', title: 'How to Use', Node: HowTo },
          { id: 'example', title: 'Example', Node: Example },
          { id: 'faq', title: 'FAQ', Node: FAQ },
        ] as const)
          .filter((s) => s.Node)
          .map((s) => {
            const Comp = s.Node as React.ComponentType
            return (
              <ToolSection key={s.title} id={s.id} title={s.title}>
                <Comp />
              </ToolSection>
            )
          })}
      </div>
      <aside className="space-y-6 hidden lg:block">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-2">On this page</div>
          <ul className="text-sm space-y-1 text-gray-800 dark:text-gray-300">
            <li><a className="hover:underline" href="#tool-ui">Start</a></li>
            {Description ? <li><a className="hover:underline" href="#description">Description</a></li> : null}
            {HowTo ? <li><a className="hover:underline" href="#how-to-use">How to Use</a></li> : null}
            {Example ? <li><a className="hover:underline" href="#example">Example</a></li> : null}
            {FAQ ? <li><a className="hover:underline" href="#faq">FAQ</a></li> : null}
          </ul>
        </div>
        {Related ? (
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-2">Related tools</div>
            <Related />
          </div>
        ) : null}
      </aside>
    </div>
  )
}
