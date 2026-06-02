import { useMemo, useState } from 'react'
import type { MockConfig, Question } from '../../types'
import { PageHeader } from '../ui/PageHeader'
import { SYLLABUS } from '../../data/syllabus'
import { allocate, feasibleTotal, DEFAULT_MOCK_MINUTES } from '../../lib/mock'

interface MockSetupProps {
  onStart: (config: MockConfig) => void
  /** Question pool the preview/feasibility is computed against. */
  pool?: Question[]
  onBack?: () => void
}

const LENGTHS = [
  { total: 100, label: 'Full Test', hint: '100 questions · exam scale' },
  { total: 50, label: 'Half Test', hint: '50 questions' },
  { total: 25, label: 'Quick Mock', hint: '25 questions' },
]

export function MockSetup({ onStart, pool, onBack }: MockSetupProps) {
  const [total, setTotal] = useState(100)
  const [minutes, setMinutes] = useState(DEFAULT_MOCK_MINUTES)

  const actualTotal = useMemo(() => feasibleTotal(total, pool), [total, pool])

  // Per-section breakdown for the chosen length (sums the subtopic allocations).
  const sectionRows = useMemo(() => {
    const alloc = allocate(total, pool)
    return SYLLABUS.map((section) => {
      const count = alloc
        .filter((a) => a.sectionId === section.id)
        .reduce((n, a) => n + a.count, 0)
      return { id: section.id, name: section.name, color: section.color, count }
    })
  }, [total, pool])

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      {onBack && (
        <button
          onClick={onBack}
          className="mb-2 text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
        >
          ← Back to modes
        </button>
      )}
      <PageHeader
        eyebrow="Mock Tests"
        title="Custom Mock Test"
        subtitle="A timed, full-length paper that mirrors the exact FIA CBT weightings, drawn from the complete unified bank."
      />

      <div className="mt-6 space-y-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        {/* Length */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-navy-800">Test length</label>
          <div className="grid grid-cols-3 gap-2">
            {LENGTHS.map((l) => {
              const selected = total === l.total
              return (
                <button
                  key={l.total}
                  onClick={() => setTotal(l.total)}
                  className={[
                    'rounded-lg border px-3 py-3 text-left transition-colors',
                    selected
                      ? 'border-navy-800 bg-navy-50 ring-1 ring-navy-800'
                      : 'border-navy-200 bg-white hover:border-navy-300',
                  ].join(' ')}
                >
                  <div className="text-sm font-semibold text-navy-800">{l.label}</div>
                  <div className="text-xs text-navy-500">{l.hint}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-navy-800">
            Time limit (minutes)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={10}
              max={180}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="flex-1 accent-navy-800"
            />
            <span className="w-20 rounded-lg border border-navy-200 px-3 py-1.5 text-center text-sm font-semibold tabular-nums text-navy-800">
              {minutes} min
            </span>
          </div>
          <p className="mt-1.5 text-xs text-navy-500">
            Default is {DEFAULT_MOCK_MINUTES} minutes. The test auto-submits when time runs out.
          </p>
        </div>

        {/* Distribution preview */}
        <div className="rounded-xl border border-navy-100 bg-navy-50/40 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy-800">Question distribution</h3>
            <span className="text-xs text-navy-500">{actualTotal} questions</span>
          </div>
          <div className="space-y-2">
            {sectionRows.map((s) => (
              <div key={s.id} className="flex items-center gap-3 text-xs">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                <span className="flex-1 font-medium text-navy-700">{s.name}</span>
                <span className="font-semibold text-navy-600">{s.count}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => onStart({ totalQuestions: total, durationMinutes: minutes })}
          className="w-full rounded-lg bg-navy-800 px-4 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
        >
          Begin mock test ({actualTotal} questions · {minutes} min)
        </button>
      </div>
    </div>
  )
}
