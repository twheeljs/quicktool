import Link from 'next/link'
import type { Metadata } from 'next'
import { tools } from '@/lib/tools/registry'
import { categoryMetadata } from '@/lib/seo'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = params.category as string
  const items = tools.filter(t => t.category === category)
  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-semibold mb-2 capitalize">{category} tools</h1>
        <p className="text-gray-600">No tools found in this category yet.</p>
      </div>
    )
  }
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2 capitalize">{category} tools</h1>
      <p className="text-gray-600 mb-6">Browse tools in the {category} category.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((tool) => (
          <Link key={tool.slug} href={`/tools/${tool.slug}`}>
            <Card className="hover:shadow-sm h-full">
              <CardHeader>
                <CardTitle>{tool.name}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-[10px] inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-700">{tool.category}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const category = params.category
  return categoryMetadata(category)
}
