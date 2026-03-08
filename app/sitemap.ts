import type { MetadataRoute } from 'next'
import { tools } from '@/lib/tools/registry'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/changelog`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ]

  const categories = [...new Set(tools.map(t => t.category))]
  const categoryPages: MetadataRoute.Sitemap = categories.map(c => ({
    url: `${siteUrl}/categories/${c}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  const toolPages: MetadataRoute.Sitemap = tools.map(t => ({
    url: `${siteUrl}/tools/${t.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...staticPages, ...categoryPages, ...toolPages]
}

