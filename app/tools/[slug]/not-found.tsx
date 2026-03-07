import Link from 'next/link'

export default function ToolNotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Tool not found</h1>
      <p className="text-gray-600">We couldn’t find the requested tool.</p>
      <Link href="/" className="inline-block underline">Browse all tools</Link>
    </div>
  )
}

