import type { Question } from '../../types'
import { SmartText } from '../SmartText'

const LETTERS = ['A', 'B', 'C', 'D']

interface ReviewCardProps {
  index: number
  question: Question
  selected: number | null
  /** When set, shows the question's section name as a small tag (used in mocks). */
  sectionLabel?: string
  /** Hide the correct/incorrect badge — for pure "review answers" (no attempt). */
  showStatus?: boolean
}

/** A single reviewed question: prompt, options (correct/your-answer marked) and explanation. */
export function ReviewCard({
  index,
  question,
  selected,
  sectionLabel,
  showStatus = true,
}: ReviewCardProps) {
  const correct = selected === question.correctIndex
  const skipped = selected === null
  const unmarked = question.correctIndex < 0

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-navy-500">Q{index + 1}</span>
        {showStatus && (
          <span
            className={[
              'rounded px-1.5 py-0.5 font-semibold',
              skipped
                ? 'bg-navy-100 text-navy-500'
                : correct
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700',
            ].join(' ')}
          >
            {skipped ? 'Skipped' : correct ? 'Correct' : 'Incorrect'}
          </span>
        )}
        {sectionLabel && (
          <span className="rounded bg-navy-100 px-1.5 py-0.5 font-medium text-navy-500">
            {sectionLabel}
          </span>
        )}
        {question.verify && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-700">
            ⚠️ VERIFY
          </span>
        )}
        {unmarked && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-700">
            answer not marked
          </span>
        )}
      </div>

      {question.passage && (
        <div className="mb-3 rounded-lg border border-navy-100 bg-navy-50/50 p-3">
          <SmartText as="p" preserveWhitespace className="text-xs leading-5 text-navy-600">
            {question.passage}
          </SmartText>
        </div>
      )}

      <SmartText as="p" className="text-sm font-medium leading-6 text-navy-900">
        {question.question}
      </SmartText>

      <div className="mt-3 space-y-1.5">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correctIndex
          const isChosenWrong = selected === i && !isCorrect
          return (
            <div
              key={i}
              className={[
                'flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm',
                isCorrect
                  ? 'border-green-300 bg-green-50 text-green-800'
                  : isChosenWrong
                    ? 'border-red-300 bg-red-50 text-red-800'
                    : 'border-navy-100 text-navy-600',
              ].join(' ')}
            >
              <span className="text-xs font-bold">{LETTERS[i]}</span>
              <span className="flex-1">{opt}</span>
              {isCorrect && <span className="text-xs font-semibold text-green-600">✓ correct</span>}
              {isChosenWrong && (
                <span className="text-xs font-semibold text-red-600">your answer</span>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-3 rounded-lg border-l-4 border-navy-300 bg-navy-50 p-3">
        <div className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-navy-500">
          Explanation
        </div>
        <SmartText as="p" className="text-sm leading-6 text-navy-700">
          {question.explanation}
        </SmartText>
      </div>
    </div>
  )
}
