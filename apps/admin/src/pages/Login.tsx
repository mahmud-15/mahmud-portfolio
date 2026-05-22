import { useState } from 'react'

export default function Login({ onLogin }: { onLogin: (pw: string) => void }) {
  const [pw, setPw] = useState('')
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-gray-900 p-8">
        <div className="mb-8 text-center">
          <div className="text-3xl font-bold text-white">Abdullah<span className="text-blue-500">.</span></div>
          <p className="mt-2 text-sm text-gray-400">Admin Panel</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onLogin(pw) }} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              required
              autoFocus
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Enter admin password"
            />
          </div>
          <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500">
            Sign In →
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-gray-600">Set VITE_ADMIN_PASSWORD in .env</p>
      </div>
    </div>
  )
}
