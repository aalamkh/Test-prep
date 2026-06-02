import type { Attempt, JournalEntry } from '../types'
import { SYLLABUS } from '../data/syllabus'
import { NOTES } from '../data/notes'
import { computeStreak } from './journal'

// ───────────────────────────────────────────────────────────────────────────
// Cross-module analytics. Folds quiz + mock attempts (and journal/notes data)
// into the metrics the Progress dashboard renders.
// ───────────────────────────────────────────────────────────────────────────

interface Tally {
  correct: number
  total: number
}

function pct(t: Tally): number {
  return t.total === 0 ? 0 : Math.round((t.correct / t.total) * 100)
}

export interface SectionMastery {
  id: string
  name: string
  color: string
  weight: number
  correct: number
  total: number
  percent: number
}

export interface SubtopicMastery {
  id: string
  name: string
  sectionId: string
  sectionName: string
  color: string
  correct: number
  total: number
  percent: number
}

export interface TrendPoint {
  index: number
  label: string
  percent: number
  kind: 'quiz' | 'mock'
}

export interface MockHistoryRow {
  id: string
  timestamp: number
  percent: number
  correct: number
  total: number
  durationSeconds?: number
}

export interface Readiness {
  score: number
  accuracyComponent: number // 0–100, syllabus-weighted accuracy
  coverageComponent: number // 0–100, notes reviewed
  consistencyComponent: number // 0–100, study streak
}

export interface Analytics {
  hasData: boolean
  attemptsCount: number
  sectionMastery: SectionMastery[]
  subtopicMastery: SubtopicMastery[]
  weakest: SubtopicMastery[]
  trend: TrendPoint[]
  mockHistory: MockHistoryRow[]
  readiness: Readiness
  streak: number
}

/** Tally correct/total for one attempt, returning overall + per-bucket maps. */
function tallyAttempt(attempt: Attempt) {
  const byId = new Map(attempt.answers.map((a) => [a.questionId, a.selectedIndex]))
  let correct = 0
  const sections = new Map<string, Tally>()
  const subtopics = new Map<string, Tally>()

  for (const q of attempt.questions) {
    const isCorrect = (byId.get(q.id) ?? null) === q.correctIndex
    if (isCorrect) correct++
    const sec = sections.get(q.section) ?? { correct: 0, total: 0 }
    sec.total++
    if (isCorrect) sec.correct++
    sections.set(q.section, sec)
    const sub = subtopics.get(q.subtopic) ?? { correct: 0, total: 0 }
    sub.total++
    if (isCorrect) sub.correct++
    subtopics.set(q.subtopic, sub)
  }
  return { correct, total: attempt.questions.length, sections, subtopics }
}

const subtopicMeta = new Map(
  SYLLABUS.flatMap((s) =>
    s.subsections.map((sub) => [sub.id, { name: sub.name, sectionId: s.id, sectionName: s.name, color: s.color }]),
  ),
)

export function computeAnalytics(
  attempts: Attempt[],
  journalEntries: JournalEntry[],
  reviewedNotes: Set<string>,
): Analytics {
  const sectionTally = new Map<string, Tally>()
  const subtopicTally = new Map<string, Tally>()

  // Oldest → newest so the trend reads left-to-right.
  const chronological = [...attempts].sort((a, b) => a.timestamp - b.timestamp)
  const trend: TrendPoint[] = []

  chronological.forEach((attempt, i) => {
    const t = tallyAttempt(attempt)
    trend.push({
      index: i + 1,
      label: `#${i + 1}`,
      percent: t.total === 0 ? 0 : Math.round((t.correct / t.total) * 100),
      kind: attempt.kind,
    })
    for (const [id, v] of t.sections) {
      const cur = sectionTally.get(id) ?? { correct: 0, total: 0 }
      cur.correct += v.correct
      cur.total += v.total
      sectionTally.set(id, cur)
    }
    for (const [id, v] of t.subtopics) {
      const cur = subtopicTally.get(id) ?? { correct: 0, total: 0 }
      cur.correct += v.correct
      cur.total += v.total
      subtopicTally.set(id, cur)
    }
  })

  const sectionMastery: SectionMastery[] = SYLLABUS.map((s) => {
    const t = sectionTally.get(s.id) ?? { correct: 0, total: 0 }
    return { id: s.id, name: s.name, color: s.color, weight: s.weight, correct: t.correct, total: t.total, percent: pct(t) }
  })

  const subtopicMastery: SubtopicMastery[] = []
  for (const [id, t] of subtopicTally) {
    const meta = subtopicMeta.get(id)
    if (!meta) continue
    subtopicMastery.push({ id, ...meta, correct: t.correct, total: t.total, percent: pct(t) })
  }

  // Weakest practised subtopics (need at least one attempt to judge).
  const weakest = [...subtopicMastery]
    .filter((s) => s.total > 0)
    .sort((a, b) => a.percent - b.percent || b.total - a.total)
    .slice(0, 5)

  const mockHistory: MockHistoryRow[] = chronological
    .filter((a) => a.kind === 'mock')
    .map((a) => {
      const t = tallyAttempt(a)
      return {
        id: a.id,
        timestamp: a.timestamp,
        percent: t.total === 0 ? 0 : Math.round((t.correct / t.total) * 100),
        correct: t.correct,
        total: t.total,
        durationSeconds: a.durationSeconds,
      }
    })
    .reverse() // newest first for display

  // ── Readiness composite ───────────────────────────────────────────────────
  // Accuracy weighted by each section's exam weight; an unpractised section
  // contributes 0, so breadth of practice matters for "readiness".
  const accuracyComponent = Math.round(
    sectionMastery.reduce((sum, s) => sum + (s.total > 0 ? s.correct / s.total : 0) * s.weight, 0),
  )
  const coverageComponent = NOTES.length
    ? Math.round((reviewedNotes.size / NOTES.length) * 100)
    : 0
  const streak = computeStreak(journalEntries)
  const consistencyComponent = Math.min(100, Math.round((Math.min(streak, 7) / 7) * 100))

  const score = Math.round(
    0.7 * accuracyComponent + 0.15 * coverageComponent + 0.15 * consistencyComponent,
  )

  return {
    hasData: attempts.length > 0 || journalEntries.length > 0 || reviewedNotes.size > 0,
    attemptsCount: attempts.length,
    sectionMastery,
    subtopicMastery,
    weakest,
    trend,
    mockHistory,
    readiness: { score, accuracyComponent, coverageComponent, consistencyComponent },
    streak,
  }
}
