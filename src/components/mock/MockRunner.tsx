import { useEffect, useMemo, useState } from 'react'
import type { AnswerRecord, MockConfig, Question } from '../../types'
import { SmartText } from '../SmartText'
import { SYLLABUS } from '../../data/syllabus'
import { formatTime } from '../../lib/quiz'

export interface RunnerBanner {
  text: string
  tone: 'verified' | 'ai'
}

interface MockRunnerProps {
  questions: Question[]
  config: MockConfig
  onFinish: (answers: AnswerRecord[], secondsSpent: number) => void
  onQuit: () => void
  /** Optional persistent source banner (verified past paper vs AI practice). */
  banner?: RunnerBanner
}

const LETTERS = ['A', 'B', 'C', 'D']
const sectionName = (id: string) => SYLLABUS.find((s) => s.id === id)?.name ?? id

export function MockRunner({ questions, config, onFinish, onQuit, banner }: MockRunnerProps) {
  const totalSeconds = config.durationMinutes * 60
  const [selected, setSelected] = useState<Record<string, number | null>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [current, setCurrent] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)

  const q = questions[current]
  const answeredCount = useMemo(
    () => Object.values(selected).filter((v) => v !== null && v !== undefined).length,
    [selected],
  )

  const submit = (auto = false) => {
    if (!auto && answeredCount < questions.length) {
      const unanswered = questions.length - answeredCount
      if (!window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return
    }
    const answers: AnswerRecord[] = questions.map((question) => ({
      questionId: question.id,
      selectedIndex: selected[question.id] ?? null,
    }))
    onFinish(answers, totalSeconds - secondsLeft)
  }

  // Strict countdown — auto-submits at zero.
  useEffect(() => {
    if (secondsLeft <= 0) {
      submit(true)
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft])

  const choose = (index: number) =>
    setSelected((prev) => ({ ...prev, [q.id]: index }))

  const toggleFlag = () =>
    setFlagged((prev) => {
      const next = new Set(prev)
      next.has(q.id) ? next.delete(q.id) : next.add(q.id)
      return next
    })

  // Group navigator buttons by section (questions are pre-sorted by section).
  const groups = useMemo(() => {
    const map: { sectionId: string; items: { q: Question; index: number }[] }[] = []
    questions.forEach((question, index) => {
      const last = map[map.length - 1]
      if (last && last.sectionId === question.section) last.items.push({ q: question, index })
      else map.push({ sectionId: question.section, items: [{ q: question, index }] })
    })
    return map
  }, [questions])

  const lowTime = secondsLeft <= 300 // last 5 minutes
  const isLast = current === questions.length - 1
  const isFlagged = flagged.has(q.id)

  return (
    <div className="flex h-full flex-col">
      {/* Sticky header with timer */}
      <div className="sticky top-0 z-10 border-b border-navy-100 bg-white/95 px-8 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <button
            onClick={onQuit}
            className="text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
          >
            ← Exit
          </button>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-navy-500 sm:inline">
              Answered <span className="font-semibold text-navy-800">{answeredCount}</span> /{' '}
              {questions.length}
            </span>
            <span
              className={[
                'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-bold tabular-nums',
                lowTime ? 'bg-red-100 text-red-700' : 'bg-navy-800 text-white',
              ].join(' ')}
            >
              <ClockIcon />
              {formatTime(Math.max(0, secondsLeft))}
            </span>
            <button
              onClick={() => submit(false)}
              className="rounded-lg bg-accent px-4 py-1.5 text-sm font-bold text-navy-900 transition-colors hover:bg-accent-soft"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Persistent source banner */}
      {banner && (
        <div
          className={[
            'border-b px-8 py-2 text-center text-xs font-medium',
            banner.tone === 'verified'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-amber-200 bg-amber-50 text-amber-800',
          ].join(' ')}
        >
          {banner.tone === 'ai' && '⚠️ '}
          {banner.text}
        </div>
      )}

      <div className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-6 px-8 py-6 lg:grid-cols-[1fr_260px]">
        {/* Question column */}
        <div>
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wide text-accent">
                  Question {current + 1} of {questions.length}
                </span>
                <span className="rounded bg-navy-100 px-1.5 py-0.5 font-medium text-navy-500">
                  {sectionName(q.section)}
                </span>
                {q.verify && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-700">
                    ⚠️ VERIFY
                  </span>
                )}
              </div>
              <button
                onClick={toggleFlag}
                className={[
                  'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors',
                  isFlagged
                    ? 'border-amber-400 bg-amber-50 text-amber-700'
                    : 'border-navy-200 text-navy-500 hover:border-navy-300',
                ].join(' ')}
              >
                <FlagIcon filled={isFlagged} />
                {isFlagged ? 'Flagged' : 'Flag'}
              </button>
            </div>

            {q.passage && (
              <div className="mb-4 rounded-xl border border-navy-100 bg-navy-50/50 p-4">
                <SmartText as="p" preserveWhitespace className="text-sm leading-6 text-navy-700">
                  {q.passage}
                </SmartText>
              </div>
            )}

            <SmartText as="p" className="text-[15px] font-medium leading-6 text-navy-900">
              {q.question}
            </SmartText>

            <div className="mt-4 space-y-2.5">
              {q.options.map((opt, i) => {
                const sel = selected[q.id] === i
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    className={[
                      'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors',
                      sel
                        ? 'border-navy-800 bg-navy-50 ring-1 ring-navy-800'
                        : 'border-navy-200 bg-white hover:border-navy-300 hover:bg-navy-50',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
                        sel ? 'border-navy-800 bg-navy-800 text-white' : 'border-navy-200 text-navy-500',
                      ].join(' ')}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="text-sm text-navy-800">{opt}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Prev / Next */}
          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              disabled={current === 0}
              className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            {isLast ? (
              <button
                onClick={() => submit(false)}
                className="rounded-lg bg-accent px-5 py-2 text-sm font-bold text-navy-900 shadow-card transition-colors hover:bg-accent-soft"
              >
                Submit test
              </button>
            ) : (
              <button
                onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
                className="rounded-lg bg-navy-800 px-5 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {/* Navigator column */}
        <aside className="rounded-2xl border border-navy-100 bg-white p-4 shadow-card lg:sticky lg:top-20 lg:self-start">
          <h3 className="mb-3 text-sm font-semibold text-navy-800">Question navigator</h3>
          <div className="space-y-3">
            {groups.map((group) => (
              <div key={group.sectionId}>
                <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-navy-400">
                  {sectionName(group.sectionId)}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map(({ q: question, index }) => {
                    const answered =
                      selected[question.id] !== null && selected[question.id] !== undefined
                    const flag = flagged.has(question.id)
                    const isCurrent = index === current
                    let cls = 'border-navy-200 bg-white text-navy-500'
                    if (answered) cls = 'border-navy-800 bg-navy-800 text-white'
                    if (flag) cls = 'border-amber-400 bg-amber-100 text-amber-800'
                    return (
                      <button
                        key={question.id}
                        onClick={() => setCurrent(index)}
                        className={[
                          'relative h-8 w-8 rounded-md border text-xs font-semibold transition-colors',
                          cls,
                          isCurrent ? 'ring-2 ring-accent ring-offset-1' : '',
                        ].join(' ')}
                      >
                        {index + 1}
                        {flag && answered && (
                          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-4 space-y-1.5 border-t border-navy-100 pt-3 text-[11px] text-navy-500">
            <Legend swatch="border border-navy-800 bg-navy-800" label="Answered" />
            <Legend swatch="border border-navy-200 bg-white" label="Unanswered" />
            <Legend swatch="border border-amber-400 bg-amber-100" label="Flagged for review" />
          </div>
        </aside>
      </div>
    </div>
  )
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-4 w-4 rounded ${swatch}`} />
      {label}
    </div>
  )
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6v4l2.5 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FlagIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 20 20"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M5 3v14" strokeLinecap="round" />
      <path d="M5 3.5h9l-2 3 2 3H5z" />
    </svg>
  )
}
