import { NextRequest, NextResponse } from 'next/server'
import { getContent } from '@/lib/content'
import { syncAllSections, isSheetsConfigured } from '@/lib/sheets'

export async function POST(req: NextRequest) {
  const secret = process.env.ADMIN_SECRET
  if (secret && req.headers.get('x-admin-secret') !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!isSheetsConfigured()) {
    return NextResponse.json({ error: 'Google Sheets not configured' }, { status: 503 })
  }

  const content = await getContent()
  await syncAllSections(content)

  return NextResponse.json({ success: true, message: 'All sections synced to Google Sheets' })
}
