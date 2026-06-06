import { readFileSync, writeFileSync } from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), 'src/data/content.json')
const BLOB_URL = () => {
  const site = process.env.NETLIFY_SITE_ID
  const base = process.env.NETLIFY_BLOBS_BASE_URL ?? 'https://api.netlify.com/api/v1/blobs'
  return site ? `${base}/${site}/portfolio/content` : null
}
const TOKEN = () => process.env.NETLIFY_TOKEN ?? ''

export async function readContent(): Promise<Record<string, any>> {
  const url = BLOB_URL()
  if (url && TOKEN()) {
    try {
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${TOKEN()}` },
        cache: 'no-store',
      })
      if (res.ok) {
        const data = await res.json()
        if (data && typeof data === 'object') return data as Record<string, any>
      }
    } catch {
      // Network error — fall through to file
    }
  }
  return JSON.parse(readFileSync(FILE, 'utf-8'))
}

export async function writeContent(content: Record<string, any>): Promise<void> {
  const url = BLOB_URL()
  if (url && TOKEN()) {
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${TOKEN()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(content),
      })
      if (res.ok) return
    } catch {
      // Network error — fall through to file
    }
  }
  writeFileSync(FILE, JSON.stringify(content, null, 2))
}
