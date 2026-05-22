// All content reads/writes go through Next.js API routes
// which proxy to Google Sheets server-side

const BASE = '/api/sheets'

export async function getSheet<T>(sheet: string): Promise<T[]> {
  const res = await fetch(`${BASE}/${sheet}`)
  if (!res.ok) throw new Error(`Failed to fetch ${sheet}`)
  return res.json()
}

export async function createRow<T>(sheet: string, data: T): Promise<void> {
  const res = await fetch(`${BASE}/${sheet}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to create row in ${sheet}`)
}

export async function updateRow<T>(sheet: string, index: number, data: T): Promise<void> {
  const res = await fetch(`${BASE}/${sheet}/${index}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to update row in ${sheet}`)
}

export async function deleteRow(sheet: string, index: number): Promise<void> {
  const res = await fetch(`${BASE}/${sheet}/${index}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(`Failed to delete row in ${sheet}`)
}
