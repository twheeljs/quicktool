export const moduleLoaders: Record<string, () => Promise<any>> = {
  'json-viewer': () => import('@/tools/json-viewer/module'),
  'base64-decode': () => import('@/tools/base64-decode/module'),
}

export async function loadToolModule(slug: string) {
  const loader = moduleLoaders[slug]
  if (!loader) return null
  return loader()
}

