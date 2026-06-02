import { useEffect, useMemo, useState } from 'react'
import type { AnswerRecord, Question, QuizConfig } from '../../types'
import { SmartText } from '../SmartText'
import { SECONDS_PER_QUESTION, formatTime } from '../../lib/quiz'

interface QuizRunnerProps {
  questions: Question[]
  config: QuizConfig
  onFinish: (answers: AnswerRecord[]) => void
  onQuit: () => void
}

const LETTERS = ['A', 'B', 'C', 'D']

export function QuizRunner({ questions, config, onFinish, onQuit }: QuizRunnerProps) {
  const [selected, setSelected] = useState<Record<string, number | null>>({})
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [current, setCurrent] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(questions.length * SECONDS_PER_QUESTION)

  const q = questions[current]
  const answeredCount = useMemo(
    () => Object.values(selected).filter((v) => v !== null && v !== undefined).length,
    [selected],
  )

  const finish = () => {
    const answers: AnswerRecord[] = questions.map((question) => ({
      questionId: question.id,
      selectedIndex: selected[question.id] ?? null,
    }))
    onFinish(answers)
  }

  // Countdown for timed mode. Auto-submits at zero.
  useEffect(() => {
    if (!config.timed) return
    if (secondsLeft <= 0) {
      finish()
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.timed, secondsLeft])

  const choose = (index: number) => {
    // In instant mode a revealed question is locked.
    if (config.feedback === 'instant' && revealed.has(q.id)) return
    setSelected((prev) => ({ ...prev, [q.id]: index }))
    if (config.feedback === 'instant') {
      setRevealed((prev) => new Set(prev).add(q.id))
    }
  }

  const isLast = current === questions.length - 1
  const lowTime = config.timed && secondsLeft <= 30

  return (
    <div className="mx-auto max-w-4xl px-8 py-6">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onQuit}
          className="text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
        >
          ← Exit
        </button>
        <div className="flex items-center gap-4">
          <span className="text-sm text-navy-500">
            Answered <span className="font-semibold text-navy-800">{answeredCount}</span> /{' '}
            {questions.length}
          </span>
          {config.timed && (
            <span
              className={[
                'rounded-md px-2.5 py-1 text-sm font-semibold tabular-nums',
                lowTime ? 'bg-red-100 text-red-700' : 'bg-navy-100 text-navy-700',
              ].join(' ')}
            >
              {formatTime(Math.max(0, secondsLeft))}
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
        <div
          className="h-full rounded-full bg-navy-800 transition-all"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question navigator */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {questions.map((question, i) => {
          const sel = selected[question.id]
          const isAnswered = sel !== null && sel !== undefined
          const isCurrent = i === current
          let cls = 'border-navy-200 bg-white text-navy-500'
          if (config.feedback === 'instant' && revealed.has(question.id)) {
            cls =
              sel === question.correctIndex
                ? 'border-green-300 bg-green-100 text-green-700'
                : 'border-red-300 bg-red-100 text-red-700'
          } else if (isAnswered) {
            cls = 'border-navy-800 bg-navy-800 text-white'
          }
          return (
            <button
              key={question.id}
              onClick={() => setCurrent(i)}
              className={[
                'h-8 w-8 rounded-md border text-xs font-semibold transition-colors',
                cls,
                isCurrent ? 'ring-2 ring-accent ring-offset-1' : '',
              ].join(' ')}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      {/* Question card */}
      <div className="mt-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <div className="mb-3 flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wide text-accent">
            Question {current + 1}
          </span>
          <span className="rounded bg-navy-100 px-1.5 py-0.5 font-medium capitalize text-navy-500">
            {q.difficulty}
          </span>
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

        {/* Options */}
        <div className="mt-4 space-y-2.5">
          {q.options.map((opt, i) => (
            <OptionButton
              key={i}
              letter={LETTERS[i]}
              text={opt}
              state={optionState({ q, index: i, selected: selected[q.id], revealed, feedback: config.feedback })}
              onClick={() => choose(i)}
            />
          ))}
        </div>

        {/* Instant feedback explanation */}
        {config.feedback === 'instant' && revealed.has(q.id) && (
          <div className="mt-4 rounded-xl border-l-4 border-navy-300 bg-navy-50 p-4">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-navy-500">
              {selected[q.id] === q.correctIndex ? 'Correct' : 'Explanation'}
            </div>
            <SmartText as="p" className="text-sm leading-6 text-navy-700">
              {q.explanation}
            </SmartText>
          </div>
        )}
      </div>

      {/* Navigation */}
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
            onClick={finish}
            className="rounded-lg bg-accent px-5 py-2 text-sm font-bold text-navy-900 shadow-card transition-colors hover:bg-accent-soft"
          >
            Finish & see results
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
  )
}

type OptState = 'idle' | 'selected' | 'correct' | 'wrong' | 'missed'

function optionState({
  q,
  index,
  selected,
  revealed,
  feedback,
}: {
  q: Question
  index: number
  selected: number | null | undefined
  revealed: Set<string>
  feedback: 'instant' | 'review'
}): OptState {
  const isRevealed = feedback === 'instant' && revealed.has(q.id)
  if (!isRevealed) {
    return selected === index ? 'selected' : 'idle'
  }
  // Revealed (instant mode): mark correct/wrong.
  if (index === q.correctIndex) return 'correct'
  if (selected === index) return 'wrong'
  return 'idle'
}

function OptionButton({
  letter,
  text,
  state,
  onClick,
}: {
  letter: string
  text: string
  state: OptState
  onClick: () => void
}) {
  const styles: Record<OptState, string> = {
    idle: 'border-navy-200 bg-white hover:border-navy-300 hover:bg-navy-50',
    selected: 'border-navy-800 bg-navy-50 ring-1 ring-navy-800',
    correct: 'border-green-400 bg-green-50 ring-1 ring-green-400',
    wrong: 'border-red-400 bg-red-50 ring-1 ring-red-400',
    missed: 'border-navy-200 bg-white',
  }
  const badge: Record<OptState, string> = {
    idle: 'border-navy-200 text-navy-500',
    selected: 'border-navy-800 bg-navy-800 text-white',
    correct: 'border-green-500 bg-green-500 text-white',
    wrong: 'border-red-500 bg-red-500 text-white',
    missed: 'border-navy-200 text-navy-500',
  }
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${styles[state]}`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${badge[state]}`}
      >
        {letter}
      </span>
      <span className="text-sm text-navy-800">{text}</span>
    </button>
  )
}
