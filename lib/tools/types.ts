export type ToolCategory = 'json' | 'text' | 'dev'

export interface ToolMeta {
  slug: string
  name: string
  description: string
  category: ToolCategory
  keywords?: string[]
}

export interface ToolModule {
  getMetadata: () => ToolMeta
  Tool: React.ComponentType
  Description?: React.ComponentType
  HowTo?: React.ComponentType
  Example?: React.ComponentType
  FAQ?: React.ComponentType
  Related?: React.ComponentType
}

