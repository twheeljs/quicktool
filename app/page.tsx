import Link from 'next/link'
import { tools } from '@/lib/tools/registry'

export default function HomePage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Developer Tools</h1>
      <p className="text-gray-600 mb-6">Curated tools for developers. Fast, modular, and SEO‑friendly.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link key={tool.slug} href={`/tools/${tool.slug}`} className="border rounded p-4 hover:shadow-sm">
            <div className="font-medium">{tool.name}</div>
            <div className="text-xs text-gray-600 mt-1">{tool.description}</div>
            <div className="text-[10px] mt-2 inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-700">{tool.category}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

