import { useMemo, useState } from 'react'
import type { AnswerRecord, ImportedPaper, MockConfig, Question, QuizConfig } from '../../types'
import { useApp } from '../../context/AppContext'
import { buildPaper } from '../../lib/mock'
import { getDueReview } from '../../lib/adaptive'
import { UNIFIED_BANK } from '../../data/unifiedBank'
import { PAST_PAPERS } from '../../data/affairs/pastPapers'
import { PageHeader } from '../ui/PageHeader'
import { MockRunner, type RunnerBanner } from '../mock/MockRunner'
import { MockResults } from '../mock/MockResults'
import { QuizRunner } from '../quiz/QuizRunner'
import { ReviewCard } from '../quiz/ReviewCard'
import { ImportForm } from './ImportForm'

const AI_BANNER: RunnerBanner = {
  text: 'AI-generated practice — modelled on the FIA pattern, not an official past paper.',
  tone: 'ai',
}

const QUIZ_CFG: QuizConfig = {
  scope: 'mixed',
  scopeKind: 'mixed',
  count: 0,
  timed: false,
  feedback: 'instant',
}

type View =
  | { kind: 'browse' }
  | { kind: 'import' }
  | { kind: 'attempt'; questions: Question[]; config: MockConfig; label: string; banner: RunnerBanner }
  | {
      kind: 'attempt-results'
      questions: Question[]
      answers: AnswerRecord[]
      secondsSpent: number
      banner: RunnerBanner
    }
  | { kind: 'review'; paper: ImportedPaper }
  | { kind: 'retry'; questions: Question[]; label: string }

export function PastPapersModule() {
  const { recordAttempt, importedPapers, addImportedPaper } = useApp()
  const [tab, setTab] = useState<'authentic' | 'pattern'>('authentic')
  const [view, setView] = useState<View>({ kind: 'browse' })

  const browse = () => setView({ kind: 'browse' })

  const startAttempt = (questions: Question[], minutes: number, label: string, banner: RunnerBanner) => {
    if (questions.length === 0) return
    setView({ kind: 'attempt', questions, config: { totalQuestions: questions.length, durationMinutes: minutes }, label, banner })
  }

  const finishAttempt = (answers: AnswerRecord[], secondsSpent: number) => {
    if (view.kind !== 'attempt') return
    recordAttempt({
      id: `pp-${Date.now()}`,
      kind: 'mock',
      timestamp: Date.now(),
      label: view.label,
      questions: view.questions,
      answers,
      durationSeconds: secondsSpent,
    })
    setView({ kind: 'attempt-results', questions: view.questions, answers, secondsSpent, banner: view.banner })
  }

  const finishRetry = (answers: AnswerRecord[]) => {
    if (view.kind !== 'retry') return
    recordAttempt({
      id: `pp-retry-${Date.now()}`,
      kind: 'quiz',
      timestamp: Date.now(),
      label: view.label,
      questions: view.questions,
      answers,
    })
    setView({ kind: 'browse' })
  }

  // ── Runner / results / review take over the whole view ─────────────────────
  if (view.kind === 'import') {
    return (
      <ImportForm
        onSave={(paper) => {
          addImportedPaper(paper)
          setTab('authentic')
          browse()
        }}
        onCancel={browse}
      />
    )
  }
  if (view.kind === 'attempt') {
    return (
      <MockRunner
        questions={view.questions}
        config={view.config}
        banner={view.banner}
        onFinish={finishAttempt}
        onQuit={browse}
      />
    )
  }
  if (view.kind === 'attempt-results') {
    return (
      <MockResults
        questions={view.questions}
        answers={view.answers}
        secondsSpent={view.secondsSpent}
        banner={view.banner}
        newTestLabel="Back to papers"
        onNewTest={browse}
      />
    )
  }
  if (view.kind === 'retry') {
    return (
      <QuizRunner
        questions={view.questions}
        config={{ ...QUIZ_CFG, count: view.questions.length }}
        onFinish={finishRetry}
        onQuit={browse}
      />
    )
  }
  if (view.kind === 'review') {
    return <ReviewPaper paper={view.paper} onBack={browse} />
  }

  // ── Browse ─────────────────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="Past Papers"
        title="Past Papers"
        subtitle="Two clearly-separated sources: real papers you import, and AI-generated practice modelled on the FIA pattern."
      />

      {/* Source tabs — visually distinct */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <SourceTab
          active={tab === 'authentic'}
          onClick={() => setTab('authentic')}
          tone="verified"
          badge="Verified"
          title="Authentic Past Papers"
          desc="Real papers you import — ground truth"
        />
        <SourceTab
          active={tab === 'pattern'}
          onClick={() => setTab('pattern')}
          tone="ai"
          badge="AI-Generated"
          title="Pattern Practice"
          desc="Modelled on FIA pattern — not official"
        />
      </div>

      <div className="mt-5">
        {tab === 'authentic' ? (
          <AuthenticSection
            papers={importedPapers}
            onImport={() => setView({ kind: 'import' })}
            onAttempt={(p) =>
              startAttempt(p.questions, Math.max(10, p.questions.length), `Authentic — ${p.post} ${p.year}`, {
                text: `Verified past paper · ${p.post} ${p.year} · Source: ${p.source}`,
                tone: 'verified',
              })
            }
            onReview={(p) => setView({ kind: 'review', paper: p })}
            onRetry={(p, qs) => setView({ kind: 'retry', questions: qs, label: `Retry — ${p.post} ${p.year}` })}
          />
        ) : (
          <PatternSection
            onAttempt={(seed, title) =>
              startAttempt(buildPaper(seed, 100, UNIFIED_BANK), 100, `Pattern Practice — ${title}`, AI_BANNER)
            }
          />
        )}
      </div>
    </div>
  )
}

// ── Source tab button ────────────────────────────────────────────────────────
function SourceTab({
  active,
  onClick,
  tone,
  badge,
  title,
  desc,
}: {
  active: boolean
  onClick: () => void
  tone: 'verified' | 'ai'
  badge: string
  title: string
  desc: string
}) {
  const ring =
    tone === 'verified'
      ? active
        ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500'
        : 'border-emerald-200 bg-white hover:border-emerald-300'
      : active
        ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-500'
        : 'border-amber-200 bg-white hover:border-amber-300'
  const chip = tone === 'verified' ? 'bg-emerald-600' : 'bg-amber-500'
  return (
    <button onClick={onClick} className={`rounded-2xl border p-4 text-left transition-colors ${ring}`}>
      <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white ${chip}`}>
        {badge}
      </span>
      <div className="mt-2 text-base font-bold text-navy-900">{title}</div>
      <div className="text-xs text-navy-500">{desc}</div>
    </button>
  )
}

// ── Authentic section ────────────────────────────────────────────────────────
function AuthenticSection({
  papers,
  onImport,
  onAttempt,
  onReview,
  onRetry,
}: {
  papers: ImportedPaper[]
  onImport: () => void
  onAttempt: (p: ImportedPaper) => void
  onReview: (p: ImportedPaper) => void
  onRetry: (p: ImportedPaper, qs: Question[]) => void
}) {
  const { deleteImportedPaper, attempts } = useApp()

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-emerald-800">
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            Verified
          </span>
          Ground truth — never auto-generated.
        </div>
        <button
          onClick={onImport}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          + Import a paper
        </button>
      </div>

      {papers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 p-10 text-center">
          <p className="text-base font-semibold text-emerald-900">No authentic papers yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-emerald-800">
            Import a verified past paper to begin. This section only contains papers you add —
            nothing is auto-generated.
          </p>
          <button
            onClick={onImport}
            className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            + Import a paper
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {papers.map((p) => {
            const ids = new Set(p.questions.map((q) => q.id))
            const wrong = getDueReview(attempts)
              .filter((d) => ids.has(d.question.id))
              .map((d) => d.question)
            return (
              <article key={p.id} className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        Verified
                      </span>
                      <h3 className="text-base font-semibold text-navy-900">
                        {p.post} · {p.year}
                      </h3>
                    </div>
                    <div className="mt-1 text-xs text-navy-500">
                      {p.questions.length} questions · Source:{' '}
                      <span className="font-medium text-navy-700">{p.source}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteImportedPaper(p.id)}
                    className="text-xs font-medium text-navy-400 transition-colors hover:text-red-600"
                  >
                    Delete
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => onAttempt(p)}
                    className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
                  >
                    Attempt (timed)
                  </button>
                  <button
                    onClick={() => onReview(p)}
                    className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50"
                  >
                    Review answers
                  </button>
                  <button
                    onClick={() => onRetry(p, wrong)}
                    disabled={wrong.length === 0}
                    className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Retry wrong ones {wrong.length > 0 ? `(${wrong.length})` : ''}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── Pattern practice section ─────────────────────────────────────────────────
function PatternSection({ onAttempt }: { onAttempt: (seed: number, title: string) => void }) {
  return (
    <div>
      <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800">
        ⚠️ AI-generated practice — modelled on the FIA pattern, not an official past paper. Factual
        questions are tagged <span className="font-semibold">⚠️ VERIFY</span>; confirm them before
        relying on them.
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {PAST_PAPERS.map((p) => (
          <div key={p.id} className="flex flex-col rounded-2xl border border-amber-200 bg-white p-5 shadow-card">
            <span className="inline-block w-fit rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              AI-Generated
            </span>
            <div className="mt-2 text-base font-bold text-navy-900">{p.title}</div>
            <div className="mt-1 flex-1 text-xs text-navy-500">
              100 questions · 100 min · exact FIA weighting · no negative marking
            </div>
            <button
              onClick={() => onAttempt(p.seed, p.title)}
              className="mt-4 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Start practice paper
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Review answers (no attempt) ──────────────────────────────────────────────
function ReviewPaper({ paper, onBack }: { paper: ImportedPaper; onBack: () => void }) {
  const unscored = useMemo(() => paper.questions.filter((q) => q.correctIndex < 0).length, [paper])
  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <button
        onClick={onBack}
        className="mb-2 text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
      >
        ← Back to papers
      </button>
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            Verified
          </span>
          <h1 className="text-base font-bold text-emerald-900">
            {paper.post} · {paper.year} — Answer Key
          </h1>
        </div>
        <p className="mt-1 text-xs text-emerald-800">
          Source: {paper.source}
          {unscored > 0 && ` · ${unscored} question(s) had no marked answer in the source`}
        </p>
      </div>
      <div className="mt-4 space-y-4">
        {paper.questions.map((q, i) => (
          <ReviewCard key={q.id} index={i} question={q} selected={null} showStatus={false} />
        ))}
      </div>
    </div>
  )
}
