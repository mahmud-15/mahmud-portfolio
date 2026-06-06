import { readFileSync, writeFileSync } from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), 'src/data/content.json')
const STORE_NAME = 'portfolio'
const CONTENT_KEY = 'content'

export async function readContent(): Promise<Record<string, any>> {
  try {
    const { getStore } = await import('@netlify/blobs')
    const store = getStore(STORE_NAME)
    const data = await store.get(CONTENT_KEY, { type: 'json' })
    if (data !== null) return data as Record<string, any>
  } catch {
    // Not in Netlify context or blobs unavailable — fall through to file
  }
  return JSON.parse(readFileSync(FILE, 'utf-8'))
}

export async function writeContent(content: Record<string, any>): Promise<void> {
  try {
    const { getStore } = await import('@netlify/blobs')
    const store = getStore(STORE_NAME)
    await store.set(CONTENT_KEY, JSON.stringify(content))
    return
  } catch {
    // Not in Netlify context — fall back to filesystem (local dev)
  }
  writeFileSync(FILE, JSON.stringify(content, null, 2))
}
