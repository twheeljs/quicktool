"use client"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-gray-600">{error.message}</p>
      <button className="border rounded px-3 py-1" onClick={() => reset()}>Try again</button>
    </div>
  )
}

