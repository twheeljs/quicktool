"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, Sun, Moon, ChevronDown, Github } from 'lucide-react'
import { tools } from '@/lib/tools/registry'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { usePathname, useRouter } from 'next/navigation'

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
  const inputRef = useRef<HTMLInputElement>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (stored) return stored
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes('MAC')
      if ((isMac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return [] as typeof tools
    return tools.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.slug.toLowerCase().includes(q) ||
      (t.keywords || []).some(k => k.toLowerCase().includes(q))
    ).slice(0, 8)
  }, [query])

  // Clear search UI when route changes
  useEffect(() => {
    setQuery('')
    setOpen(false)
  }, [pathname])

  const selectResult = (slug: string) => {
    router.push(`/tools/${slug}`)
    setQuery('')
    inputRef.current?.blur()
    setOpen(false)
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-gray-950/60">
      <div className="container py-3 flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden -ml-1" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="dark:bg-gray-950">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="mt-3">
              <Input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search tools…"
                aria-label="Search tools"
              />
              {results.length > 0 && (
                <ul className="mt-2 border dark:border-gray-800 rounded divide-y dark:divide-gray-800 max-h-80 overflow-auto">
                  {results.map(r => (
                    <li key={r.slug}>
                      <Link onClick={(e) => { e.preventDefault(); selectResult(r.slug) }} href={`/tools/${r.slug}`} className="block px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-900">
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
                  <div className="text-xs uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-2">{cat}</div>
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
            <div className="mt-6 text-sm flex items-center justify-between">
              <a href="https://github.com/twheeljs/toolhub" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle theme"
                onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
            <div className="mt-4">
              <SheetClose asChild>
                <Button variant="outline" className="w-full">Close</Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold" aria-label="QuickTool home">
            <img src="/icon.svg" alt="QuickTool logo" width={28} height={28} className="rounded" />
            <span>QuickTool</span>
          </Link>
          <span className="hidden md:block text-xs text-gray-600 dark:text-gray-400">All In One</span>
        </div>

        <nav className="hidden md:flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="px-2 flex items-center gap-1">
                Categories <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Browse</DropdownMenuLabel>
              {categories.map(cat => (
                <DropdownMenuItem key={cat} asChild>
                  <Link href={`/categories/${cat}`} className="flex items-center justify-between w-full capitalize">
                    <span>{cat}</span>
                    <Badge className="ml-2" variant="secondary">{byCategory[cat]?.length || 0}</Badge>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-900 ${pathname === '/' ? 'bg-gray-100 dark:bg-gray-900' : ''}`}
          >
            All tools
          </Link>
        </nav>

        <div className="md:ml-6 relative flex-1 md:flex-none">
          <label className="sr-only" htmlFor="site-search">Search tools</label>
          <Input
            id="site-search"
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search tools… (⌘K)"
            aria-autocomplete="list"
            className="md:w-80"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault()
                selectResult(results[0].slug)
              }
              if (e.key === 'Escape') {
                setQuery('')
                inputRef.current?.blur()
              }
            }}
          />
          {!open && results.length > 0 && (
            <div className="absolute mt-1 w-full md:w-80 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded shadow-sm divide-y dark:divide-gray-800">
              {results.map(r => (
                <Link key={r.slug} href={`/tools/${r.slug}`} onClick={(e) => { e.preventDefault(); selectResult(r.slug) }} className="block px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-900">
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-400 line-clamp-1">{r.description}</div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3 text-sm ml-auto">
          <a href="https://github.com/twheeljs/toolhub" className="hover:underline" target="_blank" rel="noreferrer"><Github className="h-5 w-5" /></a>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
            className="ml-1"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  )
}
