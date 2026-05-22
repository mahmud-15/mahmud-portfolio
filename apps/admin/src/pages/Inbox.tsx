import { useEffect, useState } from 'react'

type Submission = {
  timestamp: string; name: string; email: string; subject: string
  projectType: string; budget: string; message: string; status: string
}

type Subscriber = { email: string; source: string; subscribedAt: string }

function parseRows(rows: string[][]): Record<string, string>[] {
  if (rows.length < 2) return []
  const [headers, ...data] = rows
  return data
    .filter((r) => r.some(Boolean))
    .map((row) => Object.fromEntries(headers.map((h, i) => [h, row[i] ?? ''])))
}

export default function Inbox() {
  const [tab, setTab]               = useState<'submissions' | 'subscribers'>('submissions')
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [loading, setLoading]         = useState(true)
  const [error, setError]             = useState('')
  const [selected, setSelected]       = useState<Submission | null>(null)

  useEffect(() => {
    setLoading(true)
    setError('')
    const endpoint = tab === 'submissions' ? 'form_submissions' : 'newsletter_subscribers'
    fetch(`/api/sheets/${endpoint}`)
      .then((r) => r.json())
      .then((data) => {
        if (tab === 'submissions') setSubmissions(Array.isArray(data) ? data : [])
        else setSubscribers(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => { setError('Could not load data. Check Google Sheets connection.'); setLoading(false) })
  }, [tab])

  const statusColor = (s: string) =>
    s === 'new'     ? 'text-red-400 bg-red-500/10 border-red-500/30' :
    s === 'replied' ? 'text-green-400 bg-green-500/10 border-green-500/30' :
                      'text-gray-400 bg-white/5 border-white/10'

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Inbox</h1>
          <p className="mt-1 text-gray-400">Live data from Google Sheets</p>
        </div>
        <a
          href="https://docs.google.com/spreadsheets/d/1SwXRdymkVMa33uFP6_QnSq6Knrqsqahs89oo0v6lZMo"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400 hover:bg-green-500/20 transition"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Open Sheet
        </a>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        {(['submissions', 'subscribers'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
              tab === t
                ? 'bg-blue-600 text-white'
                : 'border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {t === 'submissions' ? (
              <span className="flex items-center gap-2">📨 Contact Form {submissions.length > 0 && <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{submissions.length}</span>}</span>
            ) : (
              <span className="flex items-center gap-2">📧 Newsletter {subscribers.length > 0 && <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{subscribers.length}</span>}</span>
            )}
          </button>
        ))}
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <svg className="mr-3 h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
          </svg>
          Loading from Google Sheets…
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-6 text-yellow-300">{error}</div>
      )}

      {/* ── Contact Form Submissions ── */}
      {!loading && !error && tab === 'submissions' && (
        <>
          {submissions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-gray-500">No submissions yet.</div>
          ) : (
            <div className="space-y-3">
              {submissions.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(item)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-left transition hover:border-blue-500/30 hover:bg-white/10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-white">{item.name}</div>
                      <div className="mt-0.5 text-sm text-gray-400">{item.email}</div>
                      {item.subject && <div className="mt-1 text-sm text-gray-300">{item.subject}</div>}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusColor(item.status)}`}>
                        {item.status || 'new'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item.timestamp ? new Date(item.timestamp).toLocaleDateString() : '—'}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Newsletter Subscribers ── */}
      {!loading && !error && tab === 'subscribers' && (
        <>
          {subscribers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-gray-500">No subscribers yet.</div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-white/10">
              {/* Table header */}
              <div className="grid grid-cols-3 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                <span>Email</span><span>Source</span><span>Subscribed</span>
              </div>
              {subscribers.map((s, i) => (
                <div key={i} className="grid grid-cols-3 border-t border-white/5 px-6 py-3.5 text-sm hover:bg-white/5">
                  <span className="text-white truncate">{s.email}</span>
                  <span className="text-gray-400">{s.source}</span>
                  <span className="text-gray-500">{s.subscribedAt ? new Date(s.subscribedAt).toLocaleDateString() : '—'}</span>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Submission detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-gray-900 p-8 shadow-2xl">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <div className="text-xl font-bold text-white">{selected.name}</div>
                <div className="mt-0.5 text-sm text-gray-400">{selected.email}</div>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-lg p-1 text-gray-500 hover:text-white transition">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="space-y-3 text-sm">
              {[
                ['Subject',      selected.subject],
                ['Project Type', selected.projectType],
                ['Budget',       selected.budget],
                ['Received',     selected.timestamp ? new Date(selected.timestamp).toLocaleString() : ''],
              ].map(([label, value]) => value && (
                <div key={label} className="flex gap-3">
                  <span className="w-28 shrink-0 text-gray-500">{label}</span>
                  <span className="text-gray-300">{value}</span>
                </div>
              ))}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-gray-300 leading-relaxed">
                {selected.message}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your inquiry'}`}
                className="flex-1 rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold text-white hover:bg-blue-500 transition"
              >
                Reply via Email
              </a>
              <button
                onClick={() => setSelected(null)}
                className="flex-1 rounded-lg border border-white/10 py-3 text-sm hover:bg-white/5 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
