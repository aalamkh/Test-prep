import { useMemo, useState } from 'react'
import type { JournalEntry } from '../../types'
import { SYLLABUS } from '../../data/syllabus'
import { useApp } from '../../context/AppContext'
import { PageHeader } from '../ui/PageHeader'
import { SmartText } from '../SmartText'
import {
  computeStats,
  formatEntryDate,
  formatMinutes,
  todayKey,
} from '../../lib/journal'

export function JournalModule() {
  const { journalEntries, addJournalEntry, deleteJournalEntry } = useApp()
  const [formOpen, setFormOpen] = useState(false)

  const stats = useMemo(() => computeStats(journalEntries), [journalEntries])

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="Journal"
        title="Study Journal"
        subtitle="Log each session, rate your confidence per section, and reflect. Consistency compounds."
        actions={
          <button
            onClick={() => setFormOpen((o) => !o)}
            className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
          >
            {formOpen ? 'Close' : '+ Log a session'}
          </button>
        }
      />

      {formOpen && (
        <div className="mt-6">
          <JournalForm
            onSave={(entry) => {
              addJournalEntry(entry)
              setFormOpen(false)
            }}
            onCancel={() => setFormOpen(false)}
          />
        </div>
      )}

      {/* Stats */}
      {journalEntries.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile label="Study streak" value={`${stats.streak}`} unit={stats.streak === 1 ? 'day' : 'days'} />
          <StatTile label="Total time" value={`${stats.totalHours}`} unit="hours" />
          <StatTile label="Days logged" value={`${stats.daysLogged}`} unit={stats.daysLogged === 1 ? 'day' : 'days'} />
          <StatTile
            label="Most studied"
            value={stats.most?.name ?? '—'}
            unit={stats.least ? `Least: ${stats.least.name}` : ''}
            small
          />
        </div>
      )}

      {/* Section study balance */}
      {journalEntries.length > 0 && (
        <div className="mt-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
          <h3 className="mb-3 text-sm font-semibold text-navy-800">Sessions per section</h3>
          <div className="space-y-2.5">
            {stats.sectionFrequency.map((s) => {
              const max = Math.max(1, ...stats.sectionFrequency.map((x) => x.count))
              return (
                <div key={s.id} className="flex items-center gap-3 text-xs">
                  <span className="w-32 shrink-0 font-medium text-navy-700">{s.name}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(s.count / max) * 100}%`, backgroundColor: s.color }}
                    />
                  </div>
                  <span className="w-6 text-right text-navy-500">{s.count}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Timeline */}
      <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Timeline</h2>
      {journalEntries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-10 text-center shadow-card">
          <p className="text-sm font-medium text-navy-700">No entries yet</p>
          <p className="mt-1 text-sm text-navy-500">
            Log your first study session to start building your streak.
          </p>
          {!formOpen && (
            <button
              onClick={() => setFormOpen(true)}
              className="mt-4 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              + Log a session
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {journalEntries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} onDelete={() => deleteJournalEntry(entry.id)} />
          ))}
        </div>
      )}
    </div>
  )
}

// ── Stats tile ───────────────────────────────────────────────────────────────
function StatTile({
  label,
  value,
  unit,
  small,
}: {
  label: string
  value: string
  unit: string
  small?: boolean
}) {
  return (
    <div className="rounded-xl border border-navy-100 bg-white p-4 shadow-card">
      <div className="text-xs font-medium uppercase tracking-wide text-navy-400">{label}</div>
      <div className={`mt-1 font-bold text-navy-900 ${small ? 'text-base leading-tight' : 'text-2xl'}`}>
        {value}
      </div>
      {unit && <div className="text-xs text-navy-500">{unit}</div>}
    </div>
  )
}

// ── New-entry form ─────────────────────────────────────────────────────────
const MINUTE_PRESETS = [30, 60, 90, 120]

function JournalForm({
  onSave,
  onCancel,
}: {
  onSave: (entry: JournalEntry) => void
  onCancel: () => void
}) {
  const [date, setDate] = useState(todayKey())
  const [topics, setTopics] = useState('')
  const [minutes, setMinutes] = useState(60)
  const [confidence, setConfidence] = useState<Record<string, number>>({})
  const [reflection, setReflection] = useState('')

  const setConf = (sectionId: string, rating: number) =>
    setConfidence((prev) => {
      const next = { ...prev }
      if (next[sectionId] === rating) delete next[sectionId]
      else next[sectionId] = rating
      return next
    })

  const canSave =
    minutes > 0 || topics.trim().length > 0 || Object.keys(confidence).length > 0

  const save = () => {
    if (!canSave) return
    onSave({
      id: `journal-${Date.now()}`,
      date,
      topics: topics.trim(),
      minutes,
      confidence,
      reflection: reflection.trim(),
    })
  }

  return (
    <div className="space-y-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Date">
          <input
            type="date"
            value={date}
            max={todayKey()}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
          />
        </Field>

        <Field label="Time spent">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              value={minutes}
              onChange={(e) => setMinutes(Math.max(0, Number(e.target.value)))}
              className="w-24 rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
            />
            <span className="text-sm text-navy-500">min</span>
            <div className="flex gap-1">
              {MINUTE_PRESETS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMinutes(m)}
                  className={[
                    'rounded-md border px-2 py-1 text-xs font-medium transition-colors',
                    minutes === m
                      ? 'border-navy-800 bg-navy-800 text-white'
                      : 'border-navy-200 text-navy-600 hover:border-navy-300',
                  ].join(' ')}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </Field>
      </div>

      <Field label="What did you study?">
        <input
          type="text"
          value={topics}
          onChange={(e) => setTopics(e.target.value)}
          placeholder="e.g. Analytical reasoning drills, Pakistan history notes…"
          className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
        />
      </Field>

      <Field label="Confidence per section (tap to rate, tap again to clear)">
        <div className="space-y-2">
          {SYLLABUS.map((section) => (
            <div key={section.id} className="flex items-center gap-3">
              <span className="flex w-36 shrink-0 items-center gap-2 text-sm text-navy-700">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: section.color }} />
                {section.name}
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((r) => {
                  const active = confidence[section.id] === r
                  return (
                    <button
                      key={r}
                      onClick={() => setConf(section.id, r)}
                      className={[
                        'h-8 w-8 rounded-md border text-xs font-semibold transition-colors',
                        active
                          ? 'border-navy-800 bg-navy-800 text-white'
                          : 'border-navy-200 text-navy-500 hover:border-navy-300',
                      ].join(' ')}
                    >
                      {r}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </Field>

      <Field label="Reflection">
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          rows={3}
          placeholder="How did it go? What felt difficult? What will you tackle next?"
          className="w-full resize-y rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
        />
      </Field>

      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-600 transition-colors hover:bg-navy-50"
        >
          Cancel
        </button>
        <button
          onClick={save}
          disabled={!canSave}
          className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Save entry
        </button>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-navy-800">{label}</label>
      {children}
    </div>
  )
}

// ── Timeline entry ─────────────────────────────────────────────────────────
function EntryCard({ entry, onDelete }: { entry: JournalEntry; onDelete: () => void }) {
  const ratedSections = SYLLABUS.filter((s) => entry.confidence[s.id])

  return (
    <article className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-navy-900">{formatEntryDate(entry.date)}</span>
          {entry.minutes > 0 && (
            <span className="rounded-md bg-navy-100 px-2 py-0.5 text-xs font-medium text-navy-600">
              {formatMinutes(entry.minutes)}
            </span>
          )}
        </div>
        <button
          onClick={onDelete}
          aria-label="Delete entry"
          className="text-xs font-medium text-navy-400 transition-colors hover:text-red-600"
        >
          Delete
        </button>
      </div>

      {entry.topics && (
        <p className="mt-2 text-sm font-medium text-navy-800">{entry.topics}</p>
      )}

      {ratedSections.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {ratedSections.map((s) => (
            <span
              key={s.id}
              className="flex items-center gap-1.5 rounded-full border border-navy-100 bg-navy-50 px-2.5 py-1 text-xs"
              title={`${s.name}: ${entry.confidence[s.id]}/5 confidence`}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="font-medium text-navy-700">{s.name}</span>
              <ConfidenceDots rating={entry.confidence[s.id]} />
            </span>
          ))}
        </div>
      )}

      {entry.reflection && (
        <div className="mt-3 rounded-lg border-l-4 border-accent/50 bg-navy-50/60 p-3">
          <SmartText as="p" className="text-sm italic leading-6 text-navy-700">
            {entry.reflection}
          </SmartText>
        </div>
      )}
    </article>
  )
}

function ConfidenceDots({ rating }: { rating: number }) {
  return (
    <span className="ml-0.5 flex gap-0.5" aria-label={`${rating} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i <= rating ? 'bg-navy-700' : 'bg-navy-200'}`}
        />
      ))}
    </span>
  )
}
