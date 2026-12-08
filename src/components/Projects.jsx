import { useMemo, useState } from 'react'

const INITIAL_COUNT = 9

const FEATURED_SLUG = 'incorruptible-company-diagnostics-capstone'
const FEATURED_LINK = 'https://extern.com/portfolios/david-knox#works'

const STATUS_ORDER = ['Idea', 'Designed', 'Prototype', 'In progress', 'Built', 'Live', 'Published', 'Paused', 'Stopped']

const STATUS_STYLE = {
  Idea: 'bg-cloud text-wood',
  Designed: 'bg-brass/15 text-wood',
  Prototype: 'bg-sky/15 text-wood',
  'In progress': 'bg-warning/20 text-wood',
  Built: 'bg-success/15 text-wood',
  Live: 'bg-success/25 text-wood',
  Published: 'bg-success/25 text-wood',
  Paused: 'bg-cloud text-wood/70',
  Stopped: 'bg-error/15 text-wood',
}

const FACETS = [
  { key: 'themes', label: 'Theme', values: (p) => p.themes },
  { key: 'type', label: 'Type', values: (p) => [p.type] },
  { key: 'status', label: 'Status', values: (p) => [p.status] },
]

function facetOptions(facet, projects) {
  const counts = new Map()
  projects.forEach((p) => facet.values(p).forEach((v) => counts.set(v, (counts.get(v) || 0) + 1)))
  const names = [...counts.keys()]
  if (facet.key === 'status') names.sort((a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b))
  else names.sort((a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b))
  return names.map((name) => ({ name, count: counts.get(name) }))
}

function StatusPill({ status }) {
  return (
    <span
      className={`inline-block font-sans text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded ${STATUS_STYLE[status] || 'bg-cloud text-wood'}`}
    >
      {status}
    </span>
  )
}

// First sentence only, so cards stay short.
const firstSentence = (text) => {
  const match = text.match(/^.*?[.!?](?=\s+[A-Z"]|$)/)
  return match ? match[0] : text
}

function ProjectCard({ project }) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-3 mb-3">
        <StatusPill status={project.status} />
        <span className="font-sans text-xs text-wood/60 whitespace-nowrap">{project.lastTouched}</span>
      </div>
      <h3 className="font-serif text-xl font-medium text-charcoal leading-snug mb-1">{project.name}</h3>
      <p className="text-wood/80 text-base leading-relaxed">{firstSentence(project.summary)}</p>
    </>
  )
  const box = 'flex flex-col h-full bg-white/40 dark:bg-white/5 border border-cloud rounded p-5'
  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className={`${box} no-underline card-hover`}>
      {body}
    </a>
  ) : (
    <article className={box}>{body}</article>
  )
}

function LockedProjects({ onUnlock }) {
  const [phrase, setPhrase] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!phrase.trim() || busy) return
    setBusy(true)
    setError('')
    try {
      await onUnlock(phrase)
    } catch {
      setError("That passphrase didn't work. Check it and try again.")
      setBusy(false)
    }
  }

  return (
    <>
      <p className="text-wood mb-6">
        My projects are private for now. If I&apos;ve shared the passphrase with you, enter it here.
      </p>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
        <label htmlFor="projects-passphrase" className="sr-only">
          Passphrase
        </label>
        <input
          id="projects-passphrase"
          type="password"
          autoComplete="off"
          spellCheck="false"
          value={phrase}
          onChange={(e) => setPhrase(e.target.value)}
          placeholder="Passphrase"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'projects-passphrase-error' : undefined}
          className="flex-1 font-sans text-base px-4 py-2 rounded border border-cloud bg-white/60 dark:bg-white/5 text-charcoal focus:outline-none focus:border-sky"
        />
        <button
          type="submit"
          disabled={busy}
          className="font-sans text-sm font-semibold px-5 py-2 rounded-full border border-sky bg-sky text-white hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {busy ? 'Checking…' : 'Unlock'}
        </button>
      </form>
      <p id="projects-passphrase-error" role="alert" className="font-sans text-sm text-error mt-3 min-h-[1.25rem]">
        {error}
      </p>
    </>
  )
}

function ProjectList({ projects }) {
  const [selected, setSelected] = useState({ themes: [], type: [], status: [] })
  const [showAll, setShowAll] = useState(false)

  const options = useMemo(
    () => Object.fromEntries(FACETS.map((f) => [f.key, facetOptions(f, projects)])),
    [projects]
  )
  const featured = projects.find((p) => p.slug === FEATURED_SLUG)

  // Within a facet, any selected value matches. Across facets, all must match.
  const visible = useMemo(
    () =>
      projects.filter((p) =>
        FACETS.every((f) => {
          const chosen = selected[f.key]
          return chosen.length === 0 || f.values(p).some((v) => chosen.includes(v))
        })
      ),
    [projects, selected]
  )

  const anySelected = FACETS.some((f) => selected[f.key].length > 0)
  const shown = showAll || anySelected ? visible : visible.slice(0, INITIAL_COUNT)

  const toggle = (key, value) =>
    setSelected((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }))

  return (
    <>
      <p className="text-wood mb-8">What I&apos;ve built, started, paused and stopped.</p>

      {featured && (
        <div className="border-l-4 border-sky bg-sky/5 rounded p-6 mb-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-sky mb-2">Featured</p>
          <h3 className="font-serif text-2xl font-medium text-charcoal">
            <a
              href={FEATURED_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal underline decoration-sky/50 underline-offset-4 hover:text-sky transition-colors"
            >
              {featured.name}
            </a>
          </h3>
        </div>
      )}

      <div className="space-y-4 mb-6">
        {FACETS.map((facet) => (
          <div key={facet.key} className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
            <span className="font-sans text-sm font-semibold uppercase tracking-wide text-wood/70 md:w-20 shrink-0">
              {facet.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {options[facet.key].map(({ name, count }) => {
                const on = selected[facet.key].includes(name)
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(facet.key, name)}
                    className={`font-sans text-sm px-3 py-1 rounded-full border transition-colors ${
                      on
                        ? 'bg-sky text-white border-sky'
                        : 'bg-transparent text-wood border-cloud hover:border-sky'
                    }`}
                  >
                    {name} <span className={on ? 'text-white/80' : 'text-wood/50'}>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 mb-6 font-sans text-sm text-wood/70">
        <span aria-live="polite">
          Showing {shown.length} of {anySelected ? `${visible.length} matching` : projects.length}
        </span>
        {anySelected && (
          <button
            type="button"
            onClick={() => setSelected({ themes: [], type: [], status: [] })}
            className="text-sky font-semibold hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="text-wood/70">Nothing matches all of those filters. Try removing one.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}

      {!anySelected && !showAll && visible.length > INITIAL_COUNT && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="font-sans text-sm font-semibold px-5 py-2 rounded-full border border-sky text-sky hover:bg-sky hover:text-white transition-colors"
          >
            Show all {visible.length} projects
          </button>
        </div>
      )}
    </>
  )
}

export default function Projects({ projects, onUnlock }) {
  return (
    <section id="projects" className="py-4 md:py-6 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="bento-card reveal">
          <h2 className="font-serif text-[clamp(1.75rem,5vw,2.441rem)] font-semibold text-charcoal tracking-[-0.01em] leading-snug mb-2">
            Projects
          </h2>
          {projects ? <ProjectList projects={projects} /> : <LockedProjects onUnlock={onUnlock} />}
        </div>
      </div>
    </section>
  )
}
