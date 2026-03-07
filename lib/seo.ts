import type { Metadata } from 'next'
import type { ToolMeta } from './tools/types'

export function toolMetadata(meta: ToolMeta): Metadata {
  const title = `${meta.name} – ToolHub`
  const description = meta.description
  const url = `https://toolhub.example.com/tools/${meta.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: meta.keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: 'ToolHub',
      type: 'website'
    },
    twitter: {
      card: 'summary',
      title,
      description
    }
  }
}

