import { readFileSync, writeFileSync } from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), 'src/data/content.json')

export type Content = ReturnType<typeof getContent>

export function getContent() {
  return JSON.parse(readFileSync(FILE, 'utf-8')) as Record<string, any>
}

export function getSection<T>(section: string): T {
  return getContent()[section] as T
}

export function setSection(section: string, data: unknown): void {
  const content = getContent()
  content[section] = data
  writeFileSync(FILE, JSON.stringify(content, null, 2))
}
