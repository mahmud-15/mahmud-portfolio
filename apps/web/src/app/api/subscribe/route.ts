import { NextResponse } from 'next/server'
import { readSheet, appendRow, isSheetsConfigured } from '@/lib/sheets'

export async function POST(request: Request) {
  const { email, source } = await request.json()

  if (!email) {
    return NextResponse.json({ error: 'Email required' }, { status: 400 })
  }

  if (isSheetsConfigured()) {
    // Check for duplicate
    const rows = await readSheet('newsletter_subscribers')
    const existing = rows.slice(1).some((row) => row[0] === email)
    if (existing) {
      return NextResponse.json({ success: true, alreadySubscribed: true })
    }

    // Append new subscriber
    await appendRow('newsletter_subscribers', [
      email,
      source ?? 'website',
      new Date().toISOString(),
    ])
  }

  return NextResponse.json({ success: true })
}
