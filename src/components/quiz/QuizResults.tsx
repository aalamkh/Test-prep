import { useMemo } from 'react'
import type { AnswerRecord, Question } from '../../types'
import { scoreQuiz } from '../../lib/quiz'
import { ScoreRing } from './ScoreRing'
import { ReviewCard } from './ReviewCard'

interface QuizResultsProps {
  questions: Question[]
  answers: AnswerRecord[]
  onNewQuiz: () => void
}

export function QuizResults({ questions, answers, onNewQuiz }: QuizResultsProps) {
  const score = useMemo(() => scoreQuiz(questions, answers), [questions, answers])
  const answerById = useMemo(
    () => new Map(answers.map((a) => [a.questionId, a.selectedIndex])),
    [answers],
  )

  const verdict =
    score.percent >= 80
      ? { label: 'Excellent', color: 'text-green-600' }
      : score.percent >= 50
        ? { label: 'Passing', color: 'text-accent' }
        : { label: 'Needs work', color: 'text-red-600' }

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Score header */}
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
              <div className="text-sm text-navy-500">
                You answered {score.percent}% of the questions correctly.
              </div>
            </div>
          </div>
          <button
            onClick={onNewQuiz}
            className="rounded-lg bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
          >
            New quiz
          </button>
        </div>

        {/* Per-section breakdown */}
        {score.sectionScores.length > 1 && (
          <div className="mt-6 border-t border-navy-100 pt-5">
            <h3 className="mb-3 text-sm font-semibold text-navy-800">Breakdown by section</h3>
            <div className="space-y-3">
              {score.sectionScores.map((s) => {
                const pct = Math.round((s.correct / s.total) * 100)
                return (
                  <div key={s.sectionId}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-sm"
                          style={{ backgroundColor: s.color }}
                        />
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
      </div>

      {/* Full review */}
      <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Review every question</h2>
      <div className="space-y-4">
        {questions.map((q, i) => (
          <ReviewCard key={q.id} index={i} question={q} selected={answerById.get(q.id) ?? null} />
        ))}
      </div>
    </div>
  )
}
