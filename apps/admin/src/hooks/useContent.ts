import { useState, useEffect, useCallback } from 'react'

const SECRET = import.meta.env.VITE_ADMIN_SECRET ?? ''

const headers = () => ({
  'Content-Type': 'application/json',
  'x-admin-secret': SECRET,
})

export function useContent<T>(section: string) {
  const [data, setData]     = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [saved, setSaved]     = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    fetch(`/api/content?section=${section}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false) })
      .catch(() => { setError('Failed to load content'); setLoading(false) })
  }, [section])

  const save = useCallback(async (updated: T) => {
    setSaving(true)
    setSaved(false)
    try {
      const res = await fetch('/api/content', {
        method: 'PATCH',
        headers: headers(),
        body: JSON.stringify({ section, data: updated }),
      })
      if (!res.ok) throw new Error()
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      setError('Failed to save')
    } finally {
      setSaving(false)
    }
  }, [section])

  return { data, setData, loading, saving, saved, error, save }
}

export async function uploadImage(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'x-admin-secret': SECRET },
    body: form,
  })
  if (!res.ok) throw new Error('Upload failed')
  const { url } = await res.json()
  return url
}
