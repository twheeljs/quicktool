"use client"
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const SUPPORT_EMAIL = 'xminimalistcreativehub@gmail.com'

export default function ReportIssuePage() {
  const [subject, setSubject] = useState('Bug report: ')
  const [details, setDetails] = useState('Steps to reproduce:\n1. ...\n2. ...\n\nExpected: ...\nActual: ...')
  const [url, setUrl] = useState('')

  const mailtoHref = useMemo(() => {
    const q = new URLSearchParams({
      subject: subject || 'QuickTool feedback',
      body: [details, url ? `\n\nPage URL: ${url}` : ''].join(''),
    })
    return `mailto:${SUPPORT_EMAIL}?${q.toString()}`
  }, [subject, details, url])

  return (
    <div className="prose prose-sm prose-gray dark:prose-invert">
      <h1>Report an Issue</h1>
      <p>
        Found a bug, typo, or have a feature request? Send us an email and include as much detail as you can.
      </p>

      <div className="space-y-3">
        <div>
          <label htmlFor="subj" className="block text-sm mb-1">Subject</label>
          <Input id="subj" value={subject} onChange={(e)=>setSubject(e.target.value)} placeholder="Bug report: JSON Viewer crashes" />
        </div>
        <div>
          <label htmlFor="url" className="block text-sm mb-1">Related Page URL (optional)</label>
          <Input id="url" value={url} onChange={(e)=>setUrl(e.target.value)} placeholder="https://yourdomain/tools/json-viewer" />
        </div>
        <div>
          <label htmlFor="details" className="block text-sm mb-1">Details</label>
          <Textarea id="details" className="min-h-[180px] font-mono" value={details} onChange={(e)=>setDetails(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <a className={buttonVariants()} href={mailtoHref}>Open Email</a>
          <a className={buttonVariants({ variant: 'outline' })} href={`mailto:${SUPPORT_EMAIL}`}>Email Support</a>
        </div>
      </div>

      <Card className="mt-6">
        <CardHeader className="text-sm font-medium">Not working as expected?</CardHeader>
        <CardContent className="text-xs text-gray-600 dark:text-gray-400">
          This uses your default email app via a <code>mailto:</code> link. If it doesn&rsquo;t open, copy the fields above and email {SUPPORT_EMAIL} manually.
        </CardContent>
      </Card>
    </div>
  )
}
