interface Props { saving: boolean; saved: boolean; onSave: () => void }

export default function SaveBar({ saving, saved, onSave }: Props) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-6 py-4 mb-6">
      <div className="text-sm">
        {saved ? (
          <span className="flex items-center gap-2 text-green-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            Saved! Changes are live on the website.
          </span>
        ) : (
          <span className="text-gray-500">Make your changes, then click Save to publish.</span>
        )}
      </div>
      <button
        onClick={onSave}
        disabled={saving}
        className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
      >
        {saving ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
            Saving…
          </span>
        ) : 'Save Changes'}
      </button>
    </div>
  )
}
