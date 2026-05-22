import { NextResponse, type NextRequest } from 'next/server'
import { readSheet, appendRow, updateRow, deleteRow, isSheetsConfigured } from '@/lib/sheets'

export async function GET(_req: NextRequest, { params }: { params: { sheet: string } }) {
  if (!isSheetsConfigured()) return NextResponse.json([], { status: 200 })
  const rows = await readSheet(params.sheet)
  if (rows.length < 2) return NextResponse.json([])
  const [headers, ...data] = rows
  const records = data.filter((r) => r.some(Boolean)).map((row) =>
    Object.fromEntries(headers.map((h: string, i: number) => [h, row[i] ?? '']))
  )
  return NextResponse.json(records)
}

export async function POST(req: NextRequest, { params }: { params: { sheet: string } }) {
  if (!isSheetsConfigured()) return NextResponse.json({ error: 'Sheets not configured' }, { status: 503 })
  const body = await req.json()
  await appendRow(params.sheet, Object.values(body) as string[])
  return NextResponse.json({ success: true })
}
