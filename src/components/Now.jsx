const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function monthLabel(key) {
  const [year, month] = key.split('-')
  return `${MONTH_NAMES[Number(month) - 1]} ${year}`
}

function previousMonth(key) {
  const [year, month] = key.split('-').map(Number)
  return month === 1 ? `${year - 1}-12` : `${year}-${String(month - 1).padStart(2, '0')}`
}

function List({ title, items }) {
  if (!items.length) return null
  return (
    <div>
      <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-wood/70 mb-3">{title}</h3>
      <ul className="space-y-1 list-none p-0 m-0">
        {items.map((p) => (
          <li key={p.slug}>
            <span className="font-serif text-lg text-charcoal">{p.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Now({ projects }) {
  const latestMonth = projects ? projects.reduce((max, p) => (p.month > max ? p.month : max), '') : ''
  const recentMonths = latestMonth ? [latestMonth, previousMonth(latestMonth)] : []
  const inProgress = projects ? projects.filter((p) => p.status === 'In progress') : []
  const recentlyDone = projects
    ? projects
        .filter((p) => ['Built', 'Live', 'Published'].includes(p.status) && recentMonths.includes(p.month))
        .slice(0, 6)
    : []

  return (
    <section id="now" className="py-4 md:py-6 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="bento-card reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 className="font-serif text-[clamp(1.75rem,5vw,2.441rem)] font-semibold text-charcoal tracking-[-0.01em] leading-snug">
              Now
            </h2>
            {latestMonth && (
              <span className="font-sans text-sm text-wood/60">Updated {monthLabel(latestMonth)}</span>
            )}
          </div>
          {projects ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <List title="Working on" items={inProgress} />
              <List title="Recently finished" items={recentlyDone} />
            </div>
          ) : (
            <p className="text-wood">What I&apos;m working on opens with the Projects passphrase above.</p>
          )}
        </div>
      </div>
    </section>
  )
}
