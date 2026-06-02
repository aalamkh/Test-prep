import { useMemo, useState } from 'react'
import type { AnswerRecord, MockConfig, QuizConfig, Question } from '../../types'
import { buildMockTest } from '../../lib/mock'
import { buildAdaptiveQuiz, buildReviewQuiz, dueReviewCount, weakestSubtopics } from '../../lib/adaptive'
import { UNIFIED_BANK, UNIFIED_BANK_SIZE } from '../../data/unifiedBank'
import { useApp } from '../../context/AppContext'
import { PageHeader } from '../ui/PageHeader'
import { MockSetup } from './MockSetup'
import { MockRunner } from './MockRunner'
import { MockResults } from './MockResults'
import { QuizRunner } from '../quiz/QuizRunner'
import { QuizResults } from '../quiz/QuizResults'

const REAL_EXAM: MockConfig = { totalQuestions: 100, durationMinutes: 100 }
const PRACTICE_QUIZ_CONFIG: QuizConfig = {
  scope: 'mixed',
  scopeKind: 'mixed',
  count: 20,
  timed: false,
  feedback: 'instant',
}

type Phase =
  | { kind: 'home' }
  | { kind: 'custom-setup' }
  // Full-length exam-style runs (real exam + custom) use the mock runner.
  | { kind: 'mock'; config: MockConfig; questions: Question[]; label: string }
  | { kind: 'mock-results'; questions: Question[]; answers: AnswerRecord[]; secondsSpent: number }
  // Adaptive / review use the quiz runner (instant feedback).
  | { kind: 'quiz'; questions: Question[]; label: string }
  | { kind: 'quiz-results'; questions: Question[]; answers: AnswerRecord[] }

export function MockModule() {
  const { recordAttempt, attempts } = useApp()
  const [phase, setPhase] = useState<Phase>({ kind: 'home' })

  const startMock = (config: MockConfig, label: string) => {
    const questions = buildMockTest(config.totalQuestions, UNIFIED_BANK)
    if (questions.length === 0) return
    setPhase({ kind: 'mock', config, questions, label })
  }

  const finishMock = (answers: AnswerRecord[], secondsSpent: number) => {
    if (phase.kind !== 'mock') return
    recordAttempt({
      id: `mock-${Date.now()}`,
      kind: 'mock',
      timestamp: Date.now(),
      label: phase.label,
      questions: phase.questions,
      answers,
      durationSeconds: secondsSpent,
    })
    setPhase({ kind: 'mock-results', questions: phase.questions, answers, secondsSpent })
  }

  const startQuiz = (questions: Question[], label: string) => {
    if (questions.length === 0) return
    setPhase({ kind: 'quiz', questions, label })
  }

  const finishQuiz = (answers: AnswerRecord[]) => {
    if (phase.kind !== 'quiz') return
    recordAttempt({
      id: `quiz-${Date.now()}`,
      kind: 'quiz',
      timestamp: Date.now(),
      label: phase.label,
      questions: phase.questions,
      answers,
    })
    setPhase({ kind: 'quiz-results', questions: phase.questions, answers })
  }

  const home = () => setPhase({ kind: 'home' })

  switch (phase.kind) {
    case 'home':
      return (
        <SimulatorHome
          onRealExam={() => startMock(REAL_EXAM, 'Real Exam')}
          onCustom={() => setPhase({ kind: 'custom-setup' })}
          onAdaptive={() => startQuiz(buildAdaptiveQuiz(20, attempts), 'Adaptive — Weak Areas')}
          onReview={() => startQuiz(buildReviewQuiz(20, attempts), 'Mistake Review')}
        />
      )
    case 'custom-setup':
      return (
        <MockSetup
          pool={UNIFIED_BANK}
          onBack={home}
          onStart={(config) => startMock(config, 'Custom Mock')}
        />
      )
    case 'mock':
      return (
        <MockRunner
          questions={phase.questions}
          config={phase.config}
          onFinish={finishMock}
          onQuit={home}
        />
      )
    case 'mock-results':
      return (
        <MockResults
          questions={phase.questions}
          answers={phase.answers}
          secondsSpent={phase.secondsSpent}
          onNewTest={home}
        />
      )
    case 'quiz':
      return (
        <QuizRunner
          questions={phase.questions}
          config={{ ...PRACTICE_QUIZ_CONFIG, count: phase.questions.length }}
          onFinish={finishQuiz}
          onQuit={home}
        />
      )
    case 'quiz-results':
      return <QuizResults questions={phase.questions} answers={phase.answers} onNewQuiz={home} />
  }
}

// ── Simulator home: mode selection + live stats ──────────────────────────────
function SimulatorHome({
  onRealExam,
  onCustom,
  onAdaptive,
  onReview,
}: {
  onRealExam: () => void
  onCustom: () => void
  onAdaptive: () => void
  onReview: () => void
}) {
  const { attempts } = useApp()
  const dueCount = useMemo(() => dueReviewCount(attempts), [attempts])
  const weakest = useMemo(() => weakestSubtopics(attempts)[0], [attempts])
  const hasHistory = attempts.length > 0

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="Mock Tests"
        title="FIA Exam Simulator"
        subtitle={`A complete simulator drawing from ${UNIFIED_BANK_SIZE} questions across every module — English, GK, Maths, Pakistan Studies, Islamiat, Current Affairs and the FIA Act.`}
      />

      {/* Live readiness chips */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Unified bank" value={`${UNIFIED_BANK_SIZE}`} sub="questions across all modules" />
        <Stat label="Due for review" value={`${dueCount}`} sub="spaced-repetition queue" />
        <Stat
          label="Weakest area"
          value={weakest ? `${weakest.percent}%` : '—'}
          sub={weakest ? weakest.name : 'take a test to find out'}
          small
        />
      </div>

      {/* Modes */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <ModeCard
          title="Real Exam Mode"
          badge="100 Q · 100 min"
          desc="A full FIA simulation: 100 MCQs in the exact syllabus weighting, a strict 100-minute timer, a question navigator, flag-for-review, no negative marking, and auto-submit."
          cta="Start real exam"
          onClick={onRealExam}
          primary
        />
        <ModeCard
          title="Weak-Area Adaptive"
          badge="20 Q · adaptive"
          desc={
            hasHistory
              ? 'A quiz weighted toward your weakest subtopics, with recently-missed questions resurfaced via spaced repetition.'
              : 'After your first test this builds a quiz targeting your weak spots. For now it serves a broad mixed set.'
          }
          cta="Start adaptive quiz"
          onClick={onAdaptive}
        />
        <ModeCard
          title="Review Mistakes"
          badge={`${dueCount} due`}
          desc="Spaced repetition: re-attempt the questions you most recently got wrong. They graduate out of the queue once you answer them correctly."
          cta={dueCount > 0 ? 'Review mistakes' : 'Nothing due yet'}
          onClick={onReview}
          disabled={dueCount === 0}
        />
        <ModeCard
          title="Custom Mock"
          badge="choose length"
          desc="Pick the length and time limit yourself. Drawn from the same unified bank in the real weighting."
          cta="Configure mock"
          onClick={onCustom}
        />
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  sub,
  small,
}: {
  label: string
  value: string
  sub: string
  small?: boolean
}) {
  return (
    <div className="rounded-xl border border-navy-100 bg-white p-4 shadow-card">
      <div className="text-xs font-medium uppercase tracking-wide text-navy-400">{label}</div>
      <div className={`mt-1 font-bold text-navy-900 ${small ? 'text-base' : 'text-2xl'}`}>{value}</div>
      <div className="text-xs text-navy-500">{sub}</div>
    </div>
  )
}

function ModeCard({
  title,
  badge,
  desc,
  cta,
  onClick,
  primary,
  disabled,
}: {
  title: string
  badge: string
  desc: string
  cta: string
  onClick: () => void
  primary?: boolean
  disabled?: boolean
}) {
  return (
    <div
      className={[
        'flex flex-col rounded-2xl border bg-white p-5 shadow-card',
        primary ? 'border-navy-300 ring-1 ring-navy-200' : 'border-navy-100',
      ].join(' ')}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-navy-900">{title}</h3>
        <span className="rounded-full bg-navy-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy-600">
          {badge}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm text-navy-500">{desc}</p>
      <button
        onClick={onClick}
        disabled={disabled}
        className={[
          'mt-4 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
          primary
            ? 'bg-accent text-navy-900 hover:bg-accent-soft'
            : 'bg-navy-800 text-white hover:bg-navy-700',
        ].join(' ')}
      >
        {cta}
      </button>
    </div>
  )
}
