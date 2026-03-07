import type { ToolMeta } from './types'

export type ToolRegistryItem = ToolMeta & {
  importPath: string
}

export const tools: ToolRegistryItem[] = [
  {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Pretty‑print and explore JSON',
    category: 'json',
    keywords: ['json', 'formatter', 'viewer'],
    importPath: '@/tools/json-viewer/module'
  },
  {
    slug: 'base64-decode',
    name: 'Base64 Decode',
    description: 'Decode Base64 strings',
    category: 'text',
    keywords: ['base64', 'decode', 'text'],
    importPath: '@/tools/base64-decode/module'
  }
]

export function getToolBySlug(slug: string) {
  return tools.find(t => t.slug === slug)
}

