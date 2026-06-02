import { useMemo } from 'react'
import type { AnswerRecord, Question } from '../../types'
import { scoreQuiz, scoreBySubtopic, formatTime } from '../../lib/quiz'
import { SYLLABUS } from '../../data/syllabus'
import { ScoreRing } from '../quiz/ScoreRing'
import { ReviewCard } from '../quiz/ReviewCard'

interface MockResultsProps {
  questions: Question[]
  answers: AnswerRecord[]
  secondsSpent: number
  onNewTest: () => void
  /** Optional source note shown at the top (verified vs AI practice). */
  banner?: { text: string; tone: 'verified' | 'ai' }
  newTestLabel?: string
}

const sectionName = (id: string) => SYLLABUS.find((s) => s.id === id)?.name ?? id

export function MockResults({
  questions,
  answers,
  secondsSpent,
  onNewTest,
  banner,
  newTestLabel = 'New mock test',
}: MockResultsProps) {
  const score = useMemo(() => scoreQuiz(questions, answers), [questions, answers])
  const subScores = useMemo(() => scoreBySubtopic(questions, answers), [questions, answers])
  const answerById = useMemo(
    () => new Map(answers.map((a) => [a.questionId, a.selectedIndex])),
    [answers],
  )

  // Weakest areas: the three subtopics with the lowest accuracy.
  const weakest = useMemo(
    () => [...subScores].sort((a, b) => a.percent - b.percent).slice(0, 3),
    [subScores],
  )

  const passed = score.percent >= 50
  const verdict = passed
    ? score.percent >= 80
      ? { label: 'Excellent', color: 'text-green-600' }
      : { label: 'Passing', color: 'text-accent' }
    : { label: 'Below passing', color: 'text-red-600' }

  const avgPerQuestion = questions.length ? Math.round(secondsSpent / questions.length) : 0

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {banner && (
        <div
          className={[
            'mb-4 rounded-xl border px-4 py-2.5 text-sm font-medium',
            banner.tone === 'verified'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-amber-200 bg-amber-50 text-amber-800',
          ].join(' ')}
        >
          {banner.tone === 'ai' && '⚠️ '}
          {banner.text}
        </div>
      )}
      {/* Header */}
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <ScoreRing percent={score.percent} />
            <div>
              <div className={`text-sm font-bold uppercase tracking-wide ${verdict.color}`}>
                {verdict.label}
              </div>
              <div className="text-2xl font-bold text-navy-900">
                {score.correct} / {score.total} correct
              </div>
              <div className="text-sm text-navy-500">Mock test complete.</div>
            </div>
          </div>
          <button
            onClick={onNewTest}
            className="rounded-lg bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
          >
            {newTestLabel}
          </button>
        </div>

        {/* Stat strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-navy-100 pt-5 sm:grid-cols-4">
          <Stat label="Overall" value={`${score.percent}%`} />
          <Stat label="Time spent" value={formatTime(secondsSpent)} />
          <Stat label="Avg / question" value={`${avgPerQuestion}s`} />
          <Stat label="Result" value={passed ? 'Pass' : 'Fail'} valueClass={passed ? 'text-green-600' : 'text-red-600'} />
        </div>
      </div>

      {/* Section-wise breakdown (only for syllabus-tagged papers) */}
      {score.sectionScores.length > 0 && (
      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <h3 className="mb-3 text-sm font-semibold text-navy-800">Section-wise performance</h3>
        <div className="space-y-3">
          {score.sectionScores.map((s) => {
            const pct = Math.round((s.correct / s.total) * 100)
            return (
              <div key={s.sectionId}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                    <span className="font-medium text-navy-700">{s.name}</span>
                  </span>
                  <span className="text-navy-500">
                    {s.correct}/{s.total} · {pct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-navy-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      )}

      {/* Weakest areas */}
      {weakest.length > 0 && (
      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <h3 className="mb-1 text-sm font-semibold text-navy-800">Focus on these areas</h3>
        <p className="mb-4 text-xs text-navy-500">
          Your lowest-scoring topics — prioritise them in your next study session.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {weakest.map((s) => (
            <div
              key={s.subtopicId}
              className="rounded-xl border border-navy-100 p-4"
              style={{ borderLeftWidth: 4, borderLeftColor: s.color }}
            >
              <div className="text-sm font-semibold text-navy-900">{s.name}</div>
              <div className="text-[11px] text-navy-400">{sectionName(s.sectionId)}</div>
              <div className="mt-2 text-2xl font-bold" style={{ color: s.color }}>
                {s.percent}%
              </div>
              <div className="text-xs text-navy-500">
                {s.correct}/{s.total} correct
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Full review */}
      <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Review every question</h2>
      <div className="space-y-4">
        {questions.map((q, i) => (
          <ReviewCard
            key={q.id}
            index={i}
            question={q}
            selected={answerById.get(q.id) ?? null}
            sectionLabel={q.section === 'imported' ? undefined : sectionName(q.section)}
          />
        ))}
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  valueClass,
}: {
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-wide text-navy-400">{label}</div>
      <div className={`mt-1 text-xl font-bold text-navy-900 ${valueClass ?? ''}`}>{value}</div>
    </div>
  )
}
