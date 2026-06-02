import { useMemo, useState } from 'react'
import type { QuizConfig } from '../../types'
import { SYLLABUS } from '../../data/syllabus'
import { PageHeader } from '../ui/PageHeader'
import { poolForConfig } from '../../lib/quiz'

interface QuizSetupProps {
  onStart: (config: QuizConfig) => void
}

// Encodes scopeKind + scope into one select value, e.g. "section:english".
type ScopeValue = 'mixed' | `section:${string}` | `subtopic:${string}`

function parseScope(value: ScopeValue): Pick<QuizConfig, 'scope' | 'scopeKind'> {
  if (value === 'mixed') return { scope: 'mixed', scopeKind: 'mixed' }
  const [kind, id] = value.split(':')
  return { scope: id, scopeKind: kind as 'section' | 'subtopic' }
}

const COUNTS = [10, 20, 30] as const

export function QuizSetup({ onStart }: QuizSetupProps) {
  const [scopeValue, setScopeValue] = useState<ScopeValue>('mixed')
  const [count, setCount] = useState<number>(10)
  const [timed, setTimed] = useState(false)
  const [feedback, setFeedback] = useState<'instant' | 'review'>('instant')

  const scope = parseScope(scopeValue)
  const available = useMemo(() => poolForConfig(scope).length, [scopeValue])

  const start = () =>
    onStart({ ...scope, count: Math.min(count, available), timed, feedback })

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <PageHeader
        eyebrow="Quizzes"
        title="Practice Quizzes"
        subtitle="Pick a topic, choose your settings, and drill the questions that carry the most marks."
      />

      <div className="mt-6 space-y-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        {/* Scope */}
        <Field label="What do you want to practice?">
          <select
            value={scopeValue}
            onChange={(e) => setScopeValue(e.target.value as ScopeValue)}
            className="w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
          >
            <option value="mixed">Mixed — all sections</option>
            {SYLLABUS.map((section) => (
              <optgroup key={section.id} label={section.name}>
                <option value={`section:${section.id}`}>
                  {section.name} — entire section
                </option>
                {section.subsections.map((sub) => (
                  <option key={sub.id} value={`subtopic:${sub.id}`}>
                    &nbsp;&nbsp;{sub.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-navy-500">
            {available} question{available === 1 ? '' : 's'} available in this scope.
          </p>
        </Field>

        {/* Number of questions */}
        <Field label="Number of questions">
          <div className="flex gap-2">
            {COUNTS.map((n) => {
              const selected = count === n
              const exceeds = n > available
              return (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={[
                    'flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors',
                    selected
                      ? 'border-navy-800 bg-navy-800 text-white'
                      : 'border-navy-200 bg-white text-navy-700 hover:border-navy-300',
                  ].join(' ')}
                >
                  {n}
                  {exceeds && (
                    <span className="ml-1 text-[10px] font-normal opacity-70">
                      (max {available})
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </Field>

        {/* Timed mode */}
        <Field label="Mode">
          <Toggle
            options={[
              { value: false, label: 'Untimed', hint: 'Go at your own pace' },
              { value: true, label: 'Timed', hint: '1 minute per question' },
            ]}
            value={timed}
            onChange={setTimed}
          />
        </Field>

        {/* Feedback mode */}
        <Field label="Feedback">
          <Toggle
            options={[
              { value: 'instant', label: 'Instant', hint: 'See answers as you go' },
              { value: 'review', label: 'Review at end', hint: 'Exam-style, no peeking' },
            ]}
            value={feedback}
            onChange={setFeedback}
          />
        </Field>

        <button
          onClick={start}
          disabled={available === 0}
          className="w-full rounded-lg bg-navy-800 px-4 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Start quiz
          {available > 0 && (
            <span className="ml-1 opacity-80">
              ({Math.min(count, available)} question{Math.min(count, available) === 1 ? '' : 's'})
            </span>
          )}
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

function Toggle<T extends string | boolean>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; hint: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => {
        const selected = opt.value === value
        return (
          <button
            key={String(opt.value)}
            onClick={() => onChange(opt.value)}
            className={[
              'rounded-lg border px-4 py-2.5 text-left transition-colors',
              selected
                ? 'border-navy-800 bg-navy-50 ring-1 ring-navy-800'
                : 'border-navy-200 bg-white hover:border-navy-300',
            ].join(' ')}
          >
            <div className="text-sm font-semibold text-navy-800">{opt.label}</div>
            <div className="text-xs text-navy-500">{opt.hint}</div>
          </button>
        )
      })}
    </div>
  )
}
