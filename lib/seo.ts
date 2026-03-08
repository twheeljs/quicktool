import type { Metadata } from 'next'
import type { ToolMeta } from './tools/types'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://quicktool.dev'

export function toolMetadata(meta: ToolMeta): Metadata {
  const title = `${meta.name} – QuickTool`
  const description = meta.description
  const url = `${siteUrl}/tools/${meta.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: meta.keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: 'QuickTool',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  }
}
