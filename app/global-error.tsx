"use client"

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html>
      <body>
        <main className="container py-10">
          <h1 className="text-2xl font-semibold mb-2">Critical error</h1>
          <p className="text-sm text-gray-600 mb-4">{error.message}</p>
          <button className="border rounded px-3 py-1" onClick={() => reset()}>Reload app</button>
        </main>
      </body>
    </html>
  )
}

