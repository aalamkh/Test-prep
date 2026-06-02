import { useMemo, useState } from 'react'
import type { AffairsArena, TimelineCategory } from '../../data/affairs/types'
import {
  AFFAIRS_NOTES,
  AFFAIRS_MCQS,
  TIMELINE,
  BRIEFS,
  TIMELINE_CATEGORIES,
} from '../../data/affairs'
import { PageHeader } from '../ui/PageHeader'
import { SmartText } from '../SmartText'
import { EnglishDrill } from '../english/EnglishDrill'
import { useApp } from '../../context/AppContext'

type Tab = 'current' | 'dates' | 'briefs'

const TABS: { id: Tab; label: string }[] = [
  { id: 'current', label: 'Current Affairs' },
  { id: 'dates', label: 'Important Dates' },
  { id: 'briefs', label: 'Analytical Briefs' },
]

export function AffairsModule() {
  const { setActiveModule } = useApp()
  const [tab, setTab] = useState<Tab>('current')

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="Current Affairs & Past Papers"
        title="Current Affairs & Past Papers"
        subtitle="The recent events FIA papers favour, an exam-date timeline, and analytical briefs. (Full practice papers now live in the Past Papers module.)"
      />

      {/* Accuracy disclaimer */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800">
        <span className="text-base leading-none">⚠️</span>
        <p>
          Current-affairs facts were checked against public sources at build time, but events move
          fast. Any item marked <span className="font-semibold">⚠️ VERIFY</span> should be confirmed
          against a current source before you rely on it — especially 2025–2026 figures.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={[
              'rounded-lg border px-4 py-2 text-sm font-semibold transition-colors',
              tab === t.id
                ? 'border-navy-800 bg-navy-800 text-white'
                : 'border-navy-200 bg-white text-navy-700 hover:border-navy-300',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === 'current' && <CurrentAffairs />}
        {tab === 'dates' && <ImportantDates />}
        {tab === 'briefs' && <Briefs />}
      </div>

      {/* Pointer to the dedicated Past Papers module */}
      <button
        onClick={() => setActiveModule('past-papers')}
        className="mt-5 w-full rounded-xl border border-dashed border-navy-200 bg-white p-4 text-left text-sm text-navy-600 transition-colors hover:border-navy-300"
      >
        Looking for full practice papers? <span className="font-semibold text-navy-800">Open the Past Papers module →</span>
      </button>
    </div>
  )
}

// ── Verify-aware text line ───────────────────────────────────────────────────
function PointLine({ text }: { text: string }) {
  const flagged = text.includes('⚠️') || text.startsWith('NOTE:')
  if (flagged) {
    return (
      <li className="rounded-lg border-l-4 border-amber-300 bg-amber-50/70 px-3 py-2">
        <SmartText as="span" className="text-sm leading-6 text-amber-900">
          {text}
        </SmartText>
      </li>
    )
  }
  return (
    <li className="flex gap-2.5">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" />
      <SmartText as="span" className="text-[15px] leading-7 text-navy-700">
        {text}
      </SmartText>
    </li>
  )
}

// ── Current Affairs (notes + per-year drill) ─────────────────────────────────
function CurrentAffairs() {
  const [arena, setArena] = useState<AffairsArena>('pakistan')
  const [drillYear, setDrillYear] = useState<string | null>(null)

  const notes = useMemo(() => AFFAIRS_NOTES.filter((n) => n.arena === arena), [arena])
  const drillYears = useMemo(
    () => Array.from(new Set(AFFAIRS_MCQS.map((m) => m.year))).sort(),
    [],
  )
  const drillMcqs = useMemo(
    () => AFFAIRS_MCQS.filter((m) => m.year === drillYear),
    [drillYear],
  )

  if (drillYear) {
    return (
      <div>
        <button
          onClick={() => setDrillYear(null)}
          className="mb-3 text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
        >
          ← Back to notes
        </button>
        <h3 className="mb-3 text-base font-semibold text-navy-900">
          Current Affairs Drill — {drillYear}
        </h3>
        <EnglishDrill key={drillYear} mcqs={drillMcqs} />
      </div>
    )
  }

  return (
    <div>
      {/* Arena toggle */}
      <div className="mb-4 inline-flex rounded-lg border border-navy-200 p-0.5">
        {(['pakistan', 'international'] as AffairsArena[]).map((a) => (
          <button
            key={a}
            onClick={() => setArena(a)}
            className={[
              'rounded-md px-4 py-1.5 text-sm font-semibold capitalize transition-colors',
              arena === a ? 'bg-navy-800 text-white' : 'text-navy-600 hover:text-navy-900',
            ].join(' ')}
          >
            {a === 'pakistan' ? 'Pakistan' : 'International'}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {notes.map((note) => (
          <article key={note.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <h3 className="mb-3 text-base font-semibold text-navy-900">{note.title}</h3>
            <ul className="space-y-2.5">
              {note.points.map((p, i) => (
                <PointLine key={i} text={p} />
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Per-year drills */}
      <div className="mt-5 rounded-2xl border border-navy-100 bg-navy-50/40 p-5">
        <h3 className="mb-1 text-sm font-semibold text-navy-800">Practice by year</h3>
        <p className="mb-3 text-xs text-navy-500">
          Drill the confirmed facts for each year (covers both Pakistan and international).
        </p>
        <div className="flex flex-wrap gap-2">
          {drillYears.map((y) => (
            <button
              key={y}
              onClick={() => setDrillYear(y)}
              className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              {y} Drill ({AFFAIRS_MCQS.filter((m) => m.year === y).length})
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Important Dates (searchable, filterable timeline) ────────────────────────
function ImportantDates() {
  const [query, setQuery] = useState('')
  const [cats, setCats] = useState<Set<TimelineCategory>>(
    () => new Set(TIMELINE_CATEGORIES.map((c) => c.id)),
  )

  const toggleCat = (c: TimelineCategory) =>
    setCats((prev) => {
      const next = new Set(prev)
      if (next.has(c)) next.delete(c)
      else next.add(c)
      return next
    })

  const events = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TIMELINE.filter((e) => cats.has(e.category))
      .filter((e) => !q || `${e.title} ${e.detail} ${e.date}`.toLowerCase().includes(q))
      .sort((a, b) => a.sortKey - b.sortKey)
  }, [query, cats])

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search dates — e.g. SAARC, Simla, nuclear, independence…"
        className="w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 shadow-card focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {TIMELINE_CATEGORIES.map((c) => {
          const on = cats.has(c.id)
          return (
            <button
              key={c.id}
              onClick={() => toggleCat(c.id)}
              className={[
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                on ? 'border-navy-800 bg-navy-800 text-white' : 'border-navy-200 text-navy-500',
              ].join(' ')}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <div className="mt-4 space-y-2.5">
        {events.length === 0 && (
          <p className="rounded-xl border border-dashed border-navy-200 bg-white p-6 text-center text-sm text-navy-500">
            No events match your filters.
          </p>
        )}
        {events.map((e) => (
          <div key={e.id} className="flex gap-4 rounded-xl border border-navy-100 bg-white p-4 shadow-card">
            <div className="w-24 shrink-0 text-sm font-bold text-navy-900">{e.date}</div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-navy-900">{e.title}</span>
                {e.verify && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
                    ⚠️ VERIFY
                  </span>
                )}
              </div>
              <SmartText as="p" className="mt-0.5 text-sm leading-6 text-navy-600">
                {e.detail}
              </SmartText>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Analytical Briefs ────────────────────────────────────────────────────────
function Briefs() {
  return (
    <div className="space-y-4">
      {BRIEFS.map((b) => (
        <article key={b.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
          <h3 className="text-base font-semibold text-navy-900">{b.title}</h3>
          <SmartText as="p" className="mt-1 text-sm italic leading-6 text-navy-500">
            {b.issue}
          </SmartText>
          <ul className="mt-3 space-y-2.5">
            {b.analysis.map((a, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <SmartText as="span" className="text-[15px] leading-7 text-navy-700">
                  {a}
                </SmartText>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
