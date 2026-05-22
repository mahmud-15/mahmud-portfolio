import { useRef, useState } from 'react'
import { uploadImage } from '../../hooks/useContent'

interface RecommendedSize {
  width: number | string
  height: number | string
  format?: string
  note?: string
}

interface Props {
  value: string
  onChange: (url: string) => void
  label?: string
  hint?: string
  recommendedSize?: RecommendedSize
}

export default function ImageUploader({ value, onChange, label = 'Image', hint, recommendedSize }: Props) {
  const inputRef  = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver]   = useState(false)

  async function handle(file: File) {
    if (!file.type.startsWith('image/')) return
    setUploading(true)
    try {
      const url = await uploadImage(file)
      onChange(url)
    } catch {
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      {/* Label + recommended size badge on the same row */}
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</label>
        {recommendedSize && (
          <span className="flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-400">
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {recommendedSize.width} × {recommendedSize.height}px
            {recommendedSize.format && <span className="text-blue-500/70">· {recommendedSize.format}</span>}
          </span>
        )}
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handle(f) }}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer overflow-hidden rounded-xl border-2 border-dashed transition ${
          dragOver ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:border-white/30'
        }`}
        style={{ minHeight: 160 }}
      >
        {value ? (
          <div className="relative">
            <img src={value} alt="Preview" className="h-40 w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition">
              <span className="rounded-lg bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                Click to change
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center px-4">
            {uploading ? (
              <>
                <svg className="mb-3 h-8 w-8 animate-spin text-blue-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                </svg>
                <span className="text-sm text-gray-400">Uploading…</span>
              </>
            ) : (
              <>
                <svg className="mb-3 h-10 w-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M4 16l4-4a3 3 0 014 0l4 4m-4-4l2-2a3 3 0 014 0l2 2M4 20h16M8 12V8m0 0V4m0 4H4m4 0h4" />
                </svg>
                <p className="text-sm font-medium text-gray-400">Drop image here or click to upload</p>

                {/* Recommended size shown prominently inside the dropzone */}
                {recommendedSize ? (
                  <div className="mt-3 rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2">
                    <p className="text-xs font-semibold text-blue-400">
                      Recommended: {recommendedSize.width} × {recommendedSize.height} px
                      {recommendedSize.format && ` · ${recommendedSize.format}`}
                    </p>
                    {recommendedSize.note && (
                      <p className="mt-0.5 text-xs text-blue-400/60">{recommendedSize.note}</p>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-gray-600">JPG, PNG, WEBP · Max 5MB</p>
                )}

                <p className="mt-2 text-xs text-gray-600">JPG, PNG, WEBP · Max 5MB</p>
              </>
            )}
          </div>
        )}

        {/* Uploading overlay when replacing existing */}
        {uploading && value && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <svg className="h-8 w-8 animate-spin text-blue-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
          </div>
        )}
      </div>

      {/* URL input + remove button */}
      {value ? (
        <div className="mt-2 flex items-center gap-3">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste image URL"
            className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 transition"
          >
            Remove
          </button>
        </div>
      ) : (
        <input
          type="text"
          placeholder="Or paste image URL"
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300 focus:border-blue-500 focus:outline-none"
        />
      )}

      {hint && <p className="mt-1.5 text-xs text-gray-600">{hint}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handle(f) }}
      />
    </div>
  )
}
