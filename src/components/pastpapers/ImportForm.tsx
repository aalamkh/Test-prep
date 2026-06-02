import { useState } from 'react'
import type { ImportedPaper, PaperPost, Question } from '../../types'
import { parsePastPaper, type ParseResult } from '../../lib/pastPaperParser'

const POSTS: PaperPost[] = ['AD', 'Inspector', 'Sub-Inspector', 'ASI', 'Constable']

const SAMPLE = `1. Who was the first Governor-General of Pakistan?
A) Liaquat Ali Khan
B) Muhammad Ali Jinnah
C) Iskander Mirza
D) Ghulam Muhammad
Answer: B

2. The FIA was established under which law?
A) Police Act 1861
B) FIA Act 1974
C) PECA 2016
D) Anti-Terrorism Act 1997
Answer: B`

export function ImportForm({
  onSave,
  onCancel,
}: {
  onSave: (paper: ImportedPaper) => void
  onCancel: () => void
}) {
  const [raw, setRaw] = useState('')
  const [post, setPost] = useState<PaperPost>('AD')
  const [year, setYear] = useState('')
  const [source, setSource] = useState('')
  const [result, setResult] = useState<ParseResult | null>(null)

  const parse = () => setResult(parsePastPaper(raw))

  const canSave = result !== null && result.questions.length > 0 && year.trim() && source.trim()

  const save = () => {
    if (!result || !canSave) return
    const id = `paper-${Date.now()}`
    // Re-key questions under the paper id so spaced-repetition stays globally unique.
    const questions: Question[] = result.questions.map((q, i) => ({ ...q, id: `${id}-q${i + 1}` }))
    onSave({
      id,
      post,
      year: year.trim(),
      source: source.trim(),
      importedAt: Date.now(),
      questions,
    })
  }

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <button
        onClick={onCancel}
        className="mb-2 text-sm font-medium text-navy-500 transition-colors hover:text-navy-800"
      >
        ← Back to papers
      </button>
      <div className="rounded-t-2xl border border-emerald-200 bg-emerald-50 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            Verified
          </span>
          <h1 className="text-lg font-bold text-emerald-900">Import an Authentic Past Paper</h1>
        </div>
        <p className="mt-1 text-sm text-emerald-800">
          Paste real past-paper text from an official/verified source. The app only structures your
          text — it never generates or alters questions.
        </p>
      </div>

      <div className="space-y-5 rounded-b-2xl border border-t-0 border-navy-100 bg-white p-6 shadow-card">
        {/* Metadata */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Post">
            <select
              value={post}
              onChange={(e) => setPost(e.target.value as PaperPost)}
              className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
            >
              {POSTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Year">
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="e.g. 2022"
              className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
            />
          </Field>
          <Field label="Source (provenance)">
            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="e.g. FPSC official PDF"
              className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
            />
          </Field>
        </div>

        {/* Raw text */}
        <Field label="Paste raw past-paper text">
          <textarea
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value)
              setResult(null)
            }}
            rows={10}
            placeholder={SAMPLE}
            className="w-full resize-y rounded-lg border border-navy-200 px-3 py-2.5 font-mono text-xs leading-5 text-navy-800 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-200"
          />
          <p className="mt-1.5 text-xs text-navy-500">
            Format: a numbered question, four options (A–D), and a line like “Answer: B”. An asterisk
            (*) on an option also marks the answer.
          </p>
        </Field>

        <div className="flex gap-2">
          <button
            onClick={parse}
            disabled={!raw.trim()}
            className="rounded-lg border border-navy-300 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Parse &amp; preview
          </button>
          <button
            onClick={() => {
              setRaw(SAMPLE)
              setResult(null)
            }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-navy-500 hover:text-navy-800"
          >
            Load sample
          </button>
        </div>

        {/* Preview */}
        {result && (
          <div className="rounded-xl border border-navy-100 bg-navy-50/40 p-4">
            <div className="text-sm font-semibold text-navy-800">
              Parsed {result.total} question{result.total === 1 ? '' : 's'} ·{' '}
              {result.withAnswer} with a marked answer
            </div>
            {result.warnings.length > 0 && (
              <ul className="mt-2 space-y-1">
                {result.warnings.slice(0, 8).map((w, i) => (
                  <li key={i} className="text-xs text-amber-700">
                    ⚠️ {w}
                  </li>
                ))}
                {result.warnings.length > 8 && (
                  <li className="text-xs text-navy-400">…and {result.warnings.length - 8} more.</li>
                )}
              </ul>
            )}
            {result.questions.length > 0 && (
              <div className="mt-3 max-h-48 space-y-2 overflow-y-auto scrollbar-slim">
                {result.questions.slice(0, 5).map((q, i) => (
                  <div key={i} className="rounded-lg border border-navy-100 bg-white p-2.5 text-xs">
                    <div className="font-medium text-navy-800">
                      {i + 1}. {q.question}
                    </div>
                    <div className="mt-1 text-navy-500">
                      {q.options.map((o, j) => (
                        <span key={j} className={j === q.correctIndex ? 'font-bold text-emerald-700' : ''}>
                          {String.fromCharCode(65 + j)}) {o}
                          {j < 3 ? '  ' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                {result.questions.length > 5 && (
                  <div className="text-xs text-navy-400">
                    …and {result.questions.length - 5} more.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-600 transition-colors hover:bg-navy-50"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={!canSave}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save paper
          </button>
        </div>
        {!canSave && result && (
          <p className="text-right text-xs text-navy-400">
            Add a year and source, and parse at least one question, to save.
          </p>
        )}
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
