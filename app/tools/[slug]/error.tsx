"use client"

export default function ToolError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Tool failed to load</h2>
      <p className="text-sm text-gray-600">{error.message}</p>
      <button className="border rounded px-3 py-1" onClick={() => reset()}>Retry</button>
    </div>
  )
}

