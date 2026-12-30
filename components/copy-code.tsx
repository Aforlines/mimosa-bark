'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="rounded-md border-2 border-dashed border-primary-foreground/60 px-6 py-3 font-mono text-3xl font-bold tracking-[0.2em]">
        {code}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="flex items-center gap-2 rounded-md bg-background px-5 py-3.5 font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
      >
        {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        {copied ? 'Copied' : 'Copy code'}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${code} copied to clipboard` : ''}
      </span>
    </div>
  )
}
