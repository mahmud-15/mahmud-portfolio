import { Outlet, NavLink } from 'react-router-dom'

const nav = [
  { label: 'Dashboard',     href: '/dashboard',     icon: '📊' },
  { label: '─── Pages ───', href: null,              icon: null },
  { label: 'Hero Section',  href: '/hero',           icon: '🏠' },
  { label: 'About Section', href: '/about',          icon: '🧑' },
  { label: 'Services',      href: '/services',       icon: '🎯' },
  { label: 'Experience',    href: '/experience',     icon: '💼' },
  { label: 'Case Studies',  href: '/case-studies',   icon: '📂' },
  { label: 'Testimonials',  href: '/testimonials',   icon: '💬' },
  { label: 'Skills',        href: '/skills',         icon: '⚡' },
  { label: 'Blog Posts',    href: '/blog',           icon: '✍️' },
  { label: '─── Other ───', href: null,              icon: null },
  { label: 'Inbox',         href: '/inbox',          icon: '📥' },
  { label: 'Site Settings', href: '/site-settings',  icon: '⚙️' },
]

export default function Layout({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="flex h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-gray-900">
        <div className="border-b border-white/10 p-6">
          <div className="text-xl font-bold">Abdullah<span className="text-blue-500">.</span></div>
          <div className="mt-1 text-xs text-gray-500">Admin Panel</div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {nav.map((item, i) => {
            if (!item.href) return (
              <div key={i} className="px-3 pb-1 pt-4 text-[10px] font-bold uppercase tracking-widest text-gray-600">
                {item.label.replace(/─+\s*/g, '').replace(/\s*─+/g, '')}
              </div>
            )
            return (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-1.5">
          <a href="http://localhost:3000" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-xs text-gray-500 hover:text-blue-400 hover:bg-white/5 transition">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            Local Preview
          </a>
          <a href="https://mahmud-portfolio-2026.netlify.app" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-xs text-gray-500 hover:text-green-400 hover:bg-white/5 transition">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Live Site
          </a>
          <button onClick={onLogout} className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-xs text-gray-500 hover:text-white hover:bg-white/5 transition">
            🚪 Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-gray-950">
        <div className="mx-auto max-w-5xl p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
