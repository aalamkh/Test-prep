import type { Attempt, Question } from '../types'
import { UNIFIED_BANK } from '../data/unifiedBank'
import { shuffle } from './quiz'
import { computeAnalytics } from './analytics'

// ───────────────────────────────────────────────────────────────────────────
// Adaptive selection + spaced repetition, derived purely from attempt history
// (no extra mutable state). A question is "due for review" when its most recent
// outcome across all attempts was incorrect; it graduates once answered right.
// ───────────────────────────────────────────────────────────────────────────

export interface DueQuestion {
  question: Question
  timesWrong: number
}

/**
 * Questions whose latest outcome was wrong (spaced-repetition queue), ordered by
 * how often they have been missed, then by most recently missed.
 */
export function getDueReview(attempts: Attempt[]): DueQuestion[] {
  const chronological = [...attempts].sort((a, b) => a.timestamp - b.timestamp)
  const state = new Map<
    string,
    { question: Question; lastWrong: boolean; timesWrong: number; lastSeen: number }
  >()

  for (const attempt of chronological) {
    const byId = new Map(attempt.answers.map((a) => [a.questionId, a.selectedIndex]))
    for (const q of attempt.questions) {
      const wrong = (byId.get(q.id) ?? null) !== q.correctIndex
      const prev = state.get(q.id)
      state.set(q.id, {
        question: q,
        lastWrong: wrong,
        timesWrong: (prev?.timesWrong ?? 0) + (wrong ? 1 : 0),
        lastSeen: attempt.timestamp,
      })
    }
  }

  return [...state.values()]
    .filter((s) => s.lastWrong)
    .sort((a, b) => b.timesWrong - a.timesWrong || b.lastSeen - a.lastSeen)
    .map((s) => ({ question: s.question, timesWrong: s.timesWrong }))
}

/** Count of questions currently due for spaced-repetition review. */
export function dueReviewCount(attempts: Attempt[]): number {
  return getDueReview(attempts).length
}

/** The weakest practised subtopics (lowest accuracy first). */
export function weakestSubtopics(attempts: Attempt[]) {
  const a = computeAnalytics(attempts, [], new Set())
  return a.subtopicMastery.filter((s) => s.total > 0).sort((x, y) => x.percent - y.percent)
}

/**
 * Build an adaptive quiz: ~30% spaced-repetition resurfacing of recently-missed
 * questions, the remainder drawn from the user's weakest subtopics. Falls back
 * to a mixed selection when there is no history yet.
 */
export function buildAdaptiveQuiz(count: number, attempts: Attempt[]): Question[] {
  const weak = weakestSubtopics(attempts)

  // Cold start: no performance data → a broad mixed quiz.
  if (weak.length === 0) {
    return shuffle(UNIFIED_BANK).slice(0, count)
  }

  const chosen: Question[] = []
  const usedIds = new Set<string>()
  const take = (q: Question) => {
    if (usedIds.has(q.id)) return
    usedIds.add(q.id)
    chosen.push(q)
  }

  // 1) Spaced repetition: up to ~30% from the due-review queue.
  const due = getDueReview(attempts)
  const reviewTarget = Math.min(due.length, Math.floor(count * 0.3))
  for (let i = 0; i < reviewTarget; i++) take(due[i].question)

  // 2) Fill from the weakest subtopics (the weaker the topic, the larger its share).
  const weakIds = weak.slice(0, 6).map((w) => w.id)
  const weakPool = shuffle(UNIFIED_BANK.filter((q) => weakIds.includes(q.subtopic)))
  for (const q of weakPool) {
    if (chosen.length >= count) break
    take(q)
  }

  // 3) Top up from anywhere if still short.
  if (chosen.length < count) {
    for (const q of shuffle(UNIFIED_BANK)) {
      if (chosen.length >= count) break
      take(q)
    }
  }

  return shuffle(chosen).slice(0, count)
}

/** Build a quiz purely from the spaced-repetition (most-recently-wrong) queue. */
export function buildReviewQuiz(count: number, attempts: Attempt[]): Question[] {
  return getDueReview(attempts)
    .slice(0, count)
    .map((d) => d.question)
}
