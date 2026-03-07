import { notFound } from 'next/navigation'
import { getToolBySlug } from '@/lib/tools/registry'
import { loadToolModule } from '@/lib/tools/loaders'

type Props = { params: { slug: string } }

export default async function ToolPage({ params }: Props) {
  const item = getToolBySlug(params.slug)
  if (!item) notFound()

  const mod = await loadToolModule(params.slug)
  if (!mod) notFound()
  const { Tool } = mod

  return <Tool />
}
