'use client'
import { useState, useEffect } from 'react'

const DAYS_THRESHOLD = 10

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function calc(iso: string): string {
  const diffMs   = Date.now() - new Date(iso).getTime()
  const diffSecs = Math.max(0, Math.floor(diffMs / 1000))
  const diffMins = Math.floor(diffSecs / 60)
  const diffHrs  = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHrs  / 24)

  // 10+ days → show the actual date
  if (diffDays >= DAYS_THRESHOLD) return formatDate(iso)

  if (diffSecs < 60) return `${diffSecs} second${diffSecs !== 1 ? 's' : ''} ago`
  if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`
  if (diffHrs  < 24) return `${diffHrs} hour${diffHrs !== 1 ? 's' : ''} ago`
  return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`
}

// Pick the right tick interval based on age
function tickMs(iso: string): number {
  const diffSecs = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000))
  if (diffSecs < 60)                   return 1_000       // every second
  if (diffSecs < 3_600)                return 60_000      // every minute
  if (diffSecs < DAYS_THRESHOLD * 86400) return 60_000    // every minute until threshold
  return 0 // no ticking needed — static date
}

export default function TimeAgo({ date, className }: { date: string; className?: string }) {
  const [label, setLabel] = useState(() => calc(date))

  useEffect(() => {
    setLabel(calc(date)) // sync immediately after hydration

    const ms = tickMs(date)
    if (ms === 0) return // older than 10 days — no interval needed

    const id = setInterval(() => setLabel(calc(date)), ms)
    return () => clearInterval(id)
  }, [date])

  return (
    <span className={className} title={new Date(date).toLocaleString()}>
      {label}
    </span>
  )
}
