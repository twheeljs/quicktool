import type { Metadata } from 'next'
import type { ToolMeta } from './tools/types'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const siteName = 'QuickTool'
const twitterCreator = process.env.NEXT_PUBLIC_TWITTER_CREATOR || undefined
const twitterSite = process.env.NEXT_PUBLIC_TWITTER_SITE || undefined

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
      siteName,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: twitterCreator,
      site: twitterSite,
    }
  }
}

export function categoryMetadata(category: string): Metadata {
  const title = `${capitalize(category)} Tools – ${siteName}`
  const description = `Browse ${siteName.toLowerCase()} ${category} tools to speed up your work.`
  const url = `${siteUrl}/categories/${category}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: twitterCreator,
      site: twitterSite,
    },
  }
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
