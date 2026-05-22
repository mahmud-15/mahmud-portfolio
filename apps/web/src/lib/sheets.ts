import { google } from 'googleapis'

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID

function getAuth() {
  const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!credentials) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON not set')
  return new google.auth.GoogleAuth({
    credentials: JSON.parse(credentials),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
}

// Always wrap sheet names in single quotes to avoid range-parse errors
function range(sheet: string, cell: string) {
  return `'${sheet.trim()}'!${cell}`
}

// ── Low-level helpers ──────────────────────────────────────────────────────

export async function readSheet(sheet: string): Promise<string[][]> {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, 'A1:ZZ'),
  })
  return (res.data.values ?? []) as string[][]
}

export async function appendRow(sheet: string, values: string[]): Promise<void> {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })
  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, 'A1'),
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [values] },
  })
}

export async function updateRow(sheet: string, rowIndex: number, values: string[]): Promise<void> {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, `A${rowIndex + 2}`),
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [values] },
  })
}

export async function deleteRow(sheet: string, rowIndex: number): Promise<void> {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, `A${rowIndex + 2}:ZZ${rowIndex + 2}`),
  })
}

// Overwrite a tab with headers + data rows (clears everything first)
async function overwriteSheet(sheet: string, rows: string[][]): Promise<void> {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })
  // Clear existing content
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, 'A1:ZZ1000'),
  })
  if (rows.length === 0) return
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: range(sheet, 'A1'),
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: rows },
  })
}

// ── Section → Sheet sync ───────────────────────────────────────────────────
// Each section maps to a specific tab with defined columns

const j = (v: unknown) => (typeof v === 'object' ? JSON.stringify(v) : String(v ?? ''))
const b = (v: unknown) => (v ? 'TRUE' : 'FALSE')

export async function syncSection(section: string, data: unknown): Promise<void> {
  if (!isSheetsConfigured()) return

  switch (section) {

    case 'site': {
      const d = data as Record<string, string>
      await overwriteSheet('site_settings', [
        ['key', 'value'],
        ...Object.entries(d).map(([k, v]) => [k, String(v ?? '')]),
      ])
      break
    }

    case 'socialLinks': {
      const d = data as Record<string, string>
      await overwriteSheet('social_links', [
        ['platform', 'url'],
        ...Object.entries(d).map(([k, v]) => [k, String(v ?? '')]),
      ])
      break
    }

    case 'hero': {
      const d = data as Record<string, string>
      await overwriteSheet('hero', [
        ['key', 'value'],
        ...Object.entries(d).map(([k, v]) => [k, String(v ?? '')]),
      ])
      break
    }

    case 'about': {
      const d = data as any
      await overwriteSheet('about_section', [
        ['key', 'value'],
        ['heading',  d.heading  ?? ''],
        ['bio1',     d.bio1     ?? ''],
        ['bio2',     d.bio2     ?? ''],
        ['image',    d.image    ?? ''],
        ['facts',    j(d.facts)        ],
      ])
      break
    }

    case 'stats': {
      const rows = data as any[]
      await overwriteSheet('stats', [
        ['prefix', 'number', 'suffix', 'label'],
        ...rows.map(s => [s.prefix ?? '', s.number ?? '', s.suffix ?? '', s.label ?? '']),
      ])
      break
    }

    case 'services': {
      const rows = data as any[]
      await overwriteSheet('services', [
        ['id', 'icon', 'title', 'short', 'deliverables'],
        ...rows.map(s => [s.id, s.icon, s.title, s.short, j(s.deliverables)]),
      ])
      break
    }

    case 'experience': {
      const rows = data as any[]
      await overwriteSheet('experience', [
        ['id', 'role', 'company', 'startDate', 'endDate', 'current', 'description', 'achievements', 'skills'],
        ...rows.map(e => [e.id, e.role, e.company, e.startDate, e.endDate ?? '', b(e.current), e.description, j(e.achievements), j(e.skills)]),
      ])
      break
    }

    case 'caseStudies': {
      const rows = data as any[]
      await overwriteSheet('case_studies', [
        ['id', 'slug', 'title', 'client', 'industry', 'coverImage', 'summary', 'challenge', 'strategy', 'results', 'metrics', 'tags', 'featured'],
        ...rows.map(c => [c.id, c.slug, c.title, c.client, c.industry, c.coverImage ?? '', c.summary, c.challenge ?? '', c.strategy ?? '', c.results ?? '', j(c.metrics), j(c.tags), b(c.featured)]),
      ])
      break
    }

    case 'testimonials': {
      const rows = data as any[]
      await overwriteSheet('testimonials', [
        ['id', 'name', 'role', 'company', 'photo', 'quote', 'rating', 'source'],
        ...rows.map(t => [t.id, t.name, t.role, t.company, t.photo ?? '', t.quote, String(t.rating), t.source]),
      ])
      break
    }

    case 'skills': {
      const rows = data as any[]
      await overwriteSheet('skills', [
        ['category', 'items'],
        ...rows.map(s => [s.category, j(s.items)]),
      ])
      break
    }

    case 'blog': {
      const rows = data as any[]
      await overwriteSheet('blog_posts', [
        ['id', 'slug', 'title', 'excerpt', 'content', 'category', 'publishedAt', 'status', 'coverImage', 'uploadedAt'],
        ...rows.map(p => [p.id, p.slug, p.title, p.excerpt, p.content ?? '', p.category, p.publishedAt, p.status, p.coverImage ?? '', p.uploadedAt ?? '']),
      ])
      break
    }

    default:
      // Unknown section — skip silently
      break
  }
}

// Sync ALL sections from content object at once (used on startup / full sync)
export async function syncAllSections(content: Record<string, unknown>): Promise<void> {
  const sections = ['site', 'socialLinks', 'hero', 'about', 'stats', 'services', 'experience', 'caseStudies', 'testimonials', 'skills', 'blog']
  for (const section of sections) {
    if (content[section] !== undefined) {
      await syncSection(section, content[section])
    }
  }
}

export function isSheetsConfigured(): boolean {
  return !!(process.env.GOOGLE_SERVICE_ACCOUNT_JSON && process.env.GOOGLE_SHEET_ID)
}
