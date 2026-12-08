// Turns the portfolio inventory (Google Sheet, downloaded as CSV) into
// src/data/projects.locked.json, which the Projects and Now sections read
// once a visitor enters the passphrase. The file is encrypted, so the public
// repository never holds the project list in plain text.
//
// Usage:
//   1. In the Google Sheet: File > Download > Comma-separated values (.csv)
//   2. PROJECTS_PASSPHRASE='the passphrase' node scripts/sync-projects.mjs path/to/downloaded.csv
//   3. Commit src/data/projects.locked.json
//
// To change the passphrase, rerun step 2 with the new one and share it with
// whoever should see the projects.
//
// Only public columns are copied. Rows marked Private are dropped here, so
// they never reach the repository. Internal columns (Next step, Source) are
// ignored. An optional "Link" column adds a link out, for Public rows only.

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { encryptJson } from './lock-data.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outPath = path.join(__dirname, '..', 'src', 'data', 'projects.locked.json')

const csvPath = process.argv[2]
const passphrase = process.env.PROJECTS_PASSPHRASE
if (!csvPath || !passphrase) {
  console.error("Usage: PROJECTS_PASSPHRASE='...' node scripts/sync-projects.mjs <inventory.csv>")
  process.exit(1)
}

function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') inQuotes = false
      else field += c
    } else if (c === '"') inQuotes = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field); rows.push(row); row = []; field = ''
    } else field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  return rows.filter((r) => r.some((cell) => cell.trim()))
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// "Jul 2026" -> "2026-07"; "2026" -> "2026-01"
function monthKey(value) {
  const parts = value.trim().toLowerCase().split(/\s+/)
  if (parts.length === 2) {
    const m = MONTHS.indexOf(parts[0].slice(0, 3))
    if (m >= 0) return `${parts[1]}-${String(m + 1).padStart(2, '0')}`
  }
  if (/^\d{4}$/.test(parts[0])) return `${parts[0]}-01`
  return ''
}

const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const list = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean)

const [header, ...rows] = parseCsv(fs.readFileSync(csvPath, 'utf-8'))
const col = (name) => header.findIndex((h) => h.trim().toLowerCase() === name.toLowerCase())
const idx = {
  name: col('Project'),
  status: col('Status'),
  theme: col('Theme'),
  type: col('Type'),
  visibility: col('Visibility'),
  livesOn: col('Lives on'),
  lastTouched: col('Last touched'),
  summary: col('What it is'),
  shows: col('What it shows'),
  link: col('Link'),
}
for (const [key, i] of Object.entries(idx)) {
  if (i < 0 && key !== 'link') {
    console.error(`Missing column for "${key}". Check the sheet's header row.`)
    process.exit(1)
  }
}

const get = (row, key) => (idx[key] >= 0 ? (row[idx[key]] || '').trim() : '')

const projects = rows
  .filter((row) => get(row, 'name') && get(row, 'visibility').toLowerCase() !== 'private')
  .map((row) => {
    const visibility = get(row, 'visibility')
    const isPublic = visibility.toLowerCase() === 'public'
    return {
      slug: slugify(get(row, 'name')),
      name: get(row, 'name'),
      status: get(row, 'status'),
      themes: list(get(row, 'theme')),
      type: get(row, 'type'),
      visibility,
      livesOn: isPublic
        ? list(get(row, 'livesOn')).filter((x) => !['not yet', 'site page only'].includes(x.toLowerCase()))
        : [],
      link: isPublic ? get(row, 'link') : '',
      lastTouched: get(row, 'lastTouched'),
      month: monthKey(get(row, 'lastTouched')),
      summary: get(row, 'summary'),
      shows: get(row, 'shows'),
    }
  })
  .sort((a, b) => b.month.localeCompare(a.month) || a.name.localeCompare(b.name))

fs.writeFileSync(outPath, JSON.stringify(await encryptJson(projects, passphrase), null, 2) + '\n')
console.log(`Wrote ${projects.length} encrypted projects to ${path.relative(process.cwd(), outPath)} (${rows.length - projects.length} private rows dropped)`)
