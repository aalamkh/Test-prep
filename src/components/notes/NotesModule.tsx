import { useMemo, useState } from 'react'
import type { Note } from '../../types'
import { NOTES } from '../../data/notes'
import { SYLLABUS } from '../../data/syllabus'
import { useApp } from '../../context/AppContext'
import { PageHeader } from '../ui/PageHeader'
import { SmartText } from '../SmartText'

/** Does a note match the search query (title, summary or any point)? */
function matches(note: Note, q: string): boolean {
  if (!q) return true
  const hay = [note.title, note.summary, ...note.points].join(' ').toLowerCase()
  return hay.includes(q.toLowerCase())
}

export function NotesModule() {
  const { reviewedNotes, toggleNoteReviewed } = useApp()
  const [query, setQuery] = useState('')
  // Sections the user has manually expanded (when not searching).
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set([SYLLABUS[0].id]),
  )

  const searching = query.trim().length > 0

  // Notes per section that match the current query.
  const bySection = useMemo(() => {
    const map = new Map<string, Note[]>()
    for (const section of SYLLABUS) {
      map.set(
        section.id,
        NOTES.filter((n) => n.section === section.id && matches(n, query)),
      )
    }
    return map
  }, [query])

  const totalMatches = useMemo(
    () => [...bySection.values()].reduce((n, list) => n + list.length, 0),
    [bySection],
  )

  const toggleSection = (id: string) =>
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="Notes"
        title="Study Notes"
        subtitle="A structured library across every section of the syllabus. Tap any word for its definition, and mark notes as reviewed to track your coverage."
      />

      {/* Search */}
      <div className="mt-6">
        <div className="relative">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes — e.g. syllogism, CPEC, Zakat, permutations…"
            className="w-full rounded-xl border border-navy-200 bg-white py-3 pl-11 pr-4 text-sm text-navy-800 shadow-card focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
          />
        </div>
        {searching && (
          <p className="mt-2 text-xs text-navy-500">
            {totalMatches} note{totalMatches === 1 ? '' : 's'} match “{query.trim()}”.
          </p>
        )}
      </div>

      {/* Accordion by section */}
      <div className="mt-5 space-y-3">
        {SYLLABUS.map((section) => {
          const notes = bySection.get(section.id) ?? []
          // When searching, hide empty sections; otherwise always show.
          if (searching && notes.length === 0) return null

          const open = searching || openSections.has(section.id)
          const reviewedCount = notes.filter((n) => reviewedNotes.has(n.id)).length

          return (
            <section
              key={section.id}
              className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card"
            >
              <button
                onClick={() => !searching && toggleSection(section.id)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-navy-50/50"
                disabled={searching}
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full"
                  style={{ backgroundColor: section.color }}
                />
                <span className="flex-1">
                  <span className="block text-base font-semibold text-navy-900">
                    {section.name}
                  </span>
                  <span className="block text-xs text-navy-500">
                    {notes.length} note{notes.length === 1 ? '' : 's'} · {reviewedCount} reviewed ·{' '}
                    {section.weight}% of exam
                  </span>
                </span>
                {!searching && <Chevron open={open} />}
              </button>

              {open && (
                <div className="space-y-4 border-t border-navy-100 bg-navy-50/30 p-4">
                  {notes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      reviewed={reviewedNotes.has(note.id)}
                      onToggle={() => toggleNoteReviewed(note.id)}
                    />
                  ))}
                </div>
              )}
            </section>
          )
        })}

        {searching && totalMatches === 0 && (
          <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-8 text-center text-sm text-navy-500">
            No notes match your search. Try a different term.
          </div>
        )}
      </div>
    </div>
  )
}

function NoteCard({
  note,
  reviewed,
  onToggle,
}: {
  note: Note
  reviewed: boolean
  onToggle: () => void
}) {
  const subName =
    SYLLABUS.flatMap((s) => s.subsections).find((s) => s.id === note.subtopic)?.name ??
    note.subtopic

  return (
    <article
      className={[
        'rounded-xl border bg-white p-5 shadow-card transition-colors',
        reviewed ? 'border-green-200' : 'border-navy-100',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="mb-1 inline-block rounded bg-navy-100 px-1.5 py-0.5 text-[11px] font-medium text-navy-500">
            {subName}
          </span>
          <h3 className="text-base font-semibold text-navy-900">{note.title}</h3>
          <SmartText as="p" className="mt-0.5 text-sm text-navy-500">
            {note.summary}
          </SmartText>
        </div>

        {/* Mark as reviewed */}
        <button
          onClick={onToggle}
          aria-pressed={reviewed}
          className={[
            'flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors',
            reviewed
              ? 'border-green-300 bg-green-50 text-green-700'
              : 'border-navy-200 text-navy-500 hover:border-navy-300',
          ].join(' ')}
        >
          <CheckIcon filled={reviewed} />
          {reviewed ? 'Reviewed' : 'Mark reviewed'}
        </button>
      </div>

      <ul className="mt-3 space-y-2.5">
        {note.points.map((point, i) => (
          <li key={i} className="flex gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: SYLLABUS.find((s) => s.id === note.section)?.color }}
            />
            <SmartText as="span" className="text-sm leading-6 text-navy-700">
              {point}
            </SmartText>
          </li>
        ))}
      </ul>
    </article>
  )
}

function SearchIcon() {
  return (
    <svg
      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="9" cy="9" r="6" />
      <path d="M14 14l4 4" strokeLinecap="round" />
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 text-navy-400 transition-transform ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 20 20"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
    >
      {filled ? (
        <path d="M5 10l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" stroke="#fff" />
      ) : (
        <path d="M5 10l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}
