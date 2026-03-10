"use client"
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { tools } from '@/lib/tools/registry'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Filter } from 'lucide-react'

const CATEGORIES: Array<'all' | 'json' | 'text' | 'encoding' | 'dev' | 'web' | 'image' | 'color' | 'crypto' | 'seo' | 'data'> = [
  'all', 'json', 'text', 'encoding', 'dev', 'web', 'image', 'color', 'crypto', 'seo', 'data'
]

export default function ToolDirectory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<typeof CATEGORIES[number]>('all')
  const [sort, setSort] = useState<'name' | 'category'>('name')
  const [pageSize, setPageSize] = useState(24)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = tools.filter(t => (category === 'all' ? true : t.category === category))
    if (q) {
      list = list.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q) ||
        (t.keywords || []).some(k => k.toLowerCase().includes(q))
      )
    }
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'category') list = [...list].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
    return list
  }, [query, category, sort])

  const visible = filtered.slice(0, pageSize)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex-1">
          <Input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={`Search ${tools.length}+ tools by name, keyword, or category…`}
            aria-label="Search tools"
          />
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2"><Filter className="h-4 w-4" /> Sort</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => setSort('name')}>Name (A–Z)</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setSort('category')}>Category</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <Button
            key={cat}
            variant={cat === category ? 'default' : 'outline'}
            onClick={() => setCategory(cat)}
          >
            {cat === 'all' ? 'All' : `${cat.charAt(0).toUpperCase()}${cat.slice(1)} tools`}
          </Button>
        ))}
      </div>

      <div className="text-xs text-gray-600">Showing {visible.length} of {filtered.length} tools</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visible.map(tool => (
          <Link key={tool.slug} href={`/tools/${tool.slug}`}>
            <Card className="hover:shadow-sm h-full bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-gray-100">{tool.name}</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge className="dark:bg-gray-800 dark:text-gray-300">{tool.category}</Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {pageSize < filtered.length ? (
        <div className="flex justify-center pt-2">
          <Button variant="outline" onClick={() => setPageSize(s => s + 24)}>Load more</Button>
        </div>
      ) : null}
    </div>
  )
}
