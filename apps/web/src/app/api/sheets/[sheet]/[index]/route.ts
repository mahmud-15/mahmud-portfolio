import { NextResponse, type NextRequest } from 'next/server'
import { updateRow, deleteRow, isSheetsConfigured } from '@/lib/sheets'

export async function PUT(req: NextRequest, { params }: { params: { sheet: string; index: string } }) {
  if (!isSheetsConfigured()) return NextResponse.json({ error: 'Sheets not configured' }, { status: 503 })
  const body = await req.json()
  await updateRow(params.sheet, parseInt(params.index), Object.values(body) as string[])
  return NextResponse.json({ success: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: { sheet: string; index: string } }) {
  if (!isSheetsConfigured()) return NextResponse.json({ error: 'Sheets not configured' }, { status: 503 })
  await deleteRow(params.sheet, parseInt(params.index))
  return NextResponse.json({ success: true })
}
