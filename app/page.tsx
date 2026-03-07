import ToolDirectory from '@/components/home/ToolDirectory'
import { Separator } from '@/components/ui/separator'

export default function HomePage() {
  return (
    <div>
      <section className="mb-6">
        <h1 className="text-3xl font-semibold mb-3">Free & Useful Tools</h1>
        <p className="text-gray-600 max-w-2xl">Discover and use 100+ fast, polished, and privacy‑friendly tools. Search by name or keyword, filter by category, and jump right in.</p>
      </section>
      <Separator className="my-6" />
      <ToolDirectory />
    </div>
  )
}
