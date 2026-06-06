import { readContent, writeContent } from './store'

export type Content = Record<string, any>

export async function getContent(): Promise<Record<string, any>> {
  return readContent()
}

export async function getSection<T>(section: string): Promise<T> {
  return (await readContent())[section] as T
}

export async function setSection(section: string, data: unknown): Promise<void> {
  const content = await readContent()
  content[section] = data
  await writeContent(content)
}
