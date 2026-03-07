"use client"
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { tools } from '@/lib/tools/registry'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'

function useCatalog() {
  return useMemo(() => {
    const byCategory = tools.reduce<Record<string, typeof tools>>((acc, t) => {
      (acc[t.category] ||= []).push(t)
      return acc
    }, {})
    // sort tools by name for stable UX
    Object.values(byCategory).forEach(list => list.sort((a, b) => a.name.localeCompare(b.name)))
    const categories = Object.keys(byCategory).sort()
    return { byCategory, categories }
  }, [])
}

export default function Header() {
  const { byCategory, categories } = useCatalog()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return [] as typeof tools
    return tools.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.slug.toLowerCase().includes(q) ||
      (t.keywords || []).some(k => k.toLowerCase().includes(q))
    ).slice(0, 8)
  }, [query])

  return (
    <header className="border-b sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container py-3 flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden -ml-1" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="mt-3">
              <Input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search tools…"
                aria-label="Search tools"
              />
              {results.length > 0 && (
                <ul className="mt-2 border rounded divide-y">
                  {results.map(r => (
                    <li key={r.slug}>
                      <Link onClick={() => setOpen(false)} href={`/tools/${r.slug}`} className="block px-3 py-2 hover:bg-gray-50">
                        {r.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-4">
              {categories.map(cat => (
                <div key={cat} className="mb-4">
                  <div className="text-xs uppercase tracking-wide text-gray-600 mb-2">{cat}</div>
                  <ul className="space-y-1">
                    {byCategory[cat].map(t => (
                      <li key={t.slug}>
                        <Link onClick={() => setOpen(false)} href={`/tools/${t.slug}`} className="hover:underline">
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 text-sm">
              <a href="https://github.com/twheeljs/toolhub" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
            </div>
            <div className="mt-4">
              <SheetClose asChild>
                <Button variant="outline" className="w-full">Close</Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/" className="text-xl font-semibold">ToolHub</Link>

        <nav className="hidden md:flex items-center gap-4 text-sm text-gray-700">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="px-2">Categories</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Browse</DropdownMenuLabel>
              {categories.map(cat => (
                <DropdownMenuItem key={cat} asChild>
                  <Link href={`/categories/${cat}`} className="capitalize">{cat}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/" className="px-2 py-1 rounded hover:bg-gray-50">All tools</Link>
        </nav>

        <div className="ml-auto md:ml-6 relative flex-1 md:flex-none">
          <label className="sr-only" htmlFor="site-search">Search tools</label>
          <Input
            id="site-search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search tools…"
            aria-autocomplete="list"
          />
          {results.length > 0 && (
            <div className="absolute mt-1 w-full md:w-80 bg-white border rounded shadow-sm divide-y">
              {results.map(r => (
                <Link key={r.slug} href={`/tools/${r.slug}`} className="block px-3 py-2 hover:bg-gray-50">
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-[11px] text-gray-600 line-clamp-1">{r.description}</div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3 text-sm">
          <a href="https://github.com/twheeljs/toolhub" className="hover:underline" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </header>
  )
}
