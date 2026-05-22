import { NextRequest, NextResponse } from 'next/server'
import { getContent, setSection } from '@/lib/content'
import { syncSection, isSheetsConfigured } from '@/lib/sheets'

function authorized(req: NextRequest) {
  const secret = process.env.ADMIN_SECRET
  if (!secret) return true
  return req.headers.get('x-admin-secret') === secret
}

// GET /api/content  — full content or ?section=hero
export async function GET(req: NextRequest) {
  const section = req.nextUrl.searchParams.get('section')
  const content = getContent()
  return NextResponse.json(section ? (content[section] ?? null) : content)
}

// PATCH /api/content  — body: { section: string, data: any }
export async function PATCH(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { section, data } = await req.json()
  if (!section) {
    return NextResponse.json({ error: 'section required' }, { status: 400 })
  }

  // 1. Write to content.json (primary store for the public website)
  setSection(section, data)

  // 2. Sync to Google Sheets in the background (non-blocking)
  if (isSheetsConfigured()) {
    syncSection(section, data).catch((err) =>
      console.error(`[Sheets] Failed to sync section "${section}":`, err.message)
    )
  }

  return NextResponse.json({ success: true })
}
