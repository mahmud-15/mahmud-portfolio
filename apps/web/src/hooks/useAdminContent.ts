'use client'
import { useState, useEffect, useCallback } from 'react'

const secret = () => process.env.NEXT_PUBLIC_ADMIN_SECRET ?? ''

export function useAdminContent<T>(section: string) {
  const [data, setData]       = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [saved, setSaved]     = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    fetch(`/api/content?section=${section}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false) })
      .catch(() => { setError('Failed to load'); setLoading(false) })
  }, [section])

  const save = useCallback(async (updated: T) => {
    setSaving(true); setSaved(false)
    try {
      const res = await fetch('/api/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret() },
        body: JSON.stringify({ section, data: updated }),
      })
      if (!res.ok) throw new Error()
      setData(updated); setSaved(true)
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
    headers: { 'x-admin-secret': secret() },
    body: form,
  })
  if (!res.ok) throw new Error('Upload failed')
  const { url } = await res.json()
  return url
}
