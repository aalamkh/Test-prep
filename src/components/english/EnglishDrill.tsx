import { useMemo, useState } from 'react'
import type { EnglishMCQ } from '../../data/english/types'
import { SmartText } from '../SmartText'

const LETTERS = ['A', 'B', 'C', 'D']

/** A self-contained MCQ drill with instant per-question feedback and a final score. */
export function EnglishDrill({ mcqs }: { mcqs: EnglishMCQ[] }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)

  const q = mcqs[index]
  const chosen = answers[q.id]
  const answered = chosen !== undefined

  const score = useMemo(
    () => mcqs.reduce((n, m) => n + (answers[m.id] === m.correctIndex ? 1 : 0), 0),
    [answers, mcqs],
  )
  const answeredCount = Object.keys(answers).length

  const choose = (i: number) => {
    if (answered) return // lock after first answer
    setAnswers((prev) => ({ ...prev, [q.id]: i }))
  }

  if (finished) {
    const pct = Math.round((score / mcqs.length) * 100)
    return (
      <div className="rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-card">
        <div className="text-sm font-bold uppercase tracking-wide text-accent">Drill complete</div>
        <div className="mt-2 text-4xl font-bold text-navy-900">
          {score} / {mcqs.length}
        </div>
        <div className="mt-1 text-sm text-navy-500">You scored {pct}% on this drill.</div>
        <button
          onClick={() => {
            setAnswers({})
            setIndex(0)
            setFinished(false)
          }}
          className="mt-5 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          Restart drill
        </button>
      </div>
    )
  }

  const isLast = index === mcqs.length - 1

  return (
    <div>
      {/* Progress */}
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="text-navy-500">
          Question <span className="font-semibold text-navy-800">{index + 1}</span> of {mcqs.length}
        </span>
        <span className="text-navy-500">
          Score <span className="font-semibold text-navy-800">{score}</span> / {answeredCount}
        </span>
      </div>
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
        <div
          className="h-full rounded-full bg-navy-800 transition-all"
          style={{ width: `${((index + 1) / mcqs.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        {q.passage && (
          <div className="mb-4 rounded-xl border border-navy-100 bg-navy-50/50 p-4">
            <SmartText as="p" className="text-sm leading-7 text-navy-700">
              {q.passage}
            </SmartText>
          </div>
        )}

        <SmartText as="p" className="text-[15px] font-medium leading-7 text-navy-900">
          {q.question}
        </SmartText>

        <div className="mt-4 space-y-2.5">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correctIndex
            const isChosen = chosen === i
            let cls = 'border-navy-200 bg-white hover:border-navy-300 hover:bg-navy-50'
            let badge = 'border-navy-200 text-navy-500'
            if (answered) {
              if (isCorrect) {
                cls = 'border-green-400 bg-green-50'
                badge = 'border-green-500 bg-green-500 text-white'
              } else if (isChosen) {
                cls = 'border-red-400 bg-red-50'
                badge = 'border-red-500 bg-red-500 text-white'
              }
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${cls} ${
                  answered ? 'cursor-default' : ''
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${badge}`}
                >
                  {LETTERS[i]}
                </span>
                {/* Options are plain (not SmartText) so the whole row stays clickable. */}
                <span className="text-sm text-navy-800">{opt}</span>
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="mt-4 rounded-xl border-l-4 border-navy-300 bg-navy-50 p-4">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-navy-500">
              {chosen === q.correctIndex ? 'Correct' : 'Explanation'}
            </div>
            <SmartText as="p" className="text-sm leading-6 text-navy-700">
              {q.explanation}
            </SmartText>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        {isLast ? (
          <button
            onClick={() => setFinished(true)}
            className="rounded-lg bg-accent px-5 py-2 text-sm font-bold text-navy-900 shadow-card transition-colors hover:bg-accent-soft"
          >
            Finish drill
          </button>
        ) : (
          <button
            onClick={() => setIndex((i) => Math.min(mcqs.length - 1, i + 1))}
            className="rounded-lg bg-navy-800 px-5 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
          >
            Next
          </button>
        )}
      </div>
    </div>
  )
}
