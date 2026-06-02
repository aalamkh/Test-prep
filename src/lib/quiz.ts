import type { AnswerRecord, Question, QuizConfig } from '../types'
import { SYLLABUS } from '../data/syllabus'
import { QUESTION_BANK } from '../data/questions'

// ───────────────────────────────────────────────────────────────────────────
// Pure helpers for building and scoring a quiz. Kept free of React so they can
// be reused by the Mock Test and Progress modules later.
// ───────────────────────────────────────────────────────────────────────────

/** Fisher–Yates shuffle returning a new array (does not mutate the input). */
export function shuffle<T>(input: readonly T[]): T[] {
  const arr = input.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** The pool of questions a given scope can draw from. */
export function poolForConfig(config: Pick<QuizConfig, 'scope' | 'scopeKind'>): Question[] {
  switch (config.scopeKind) {
    case 'section':
      return QUESTION_BANK.filter((q) => q.section === config.scope)
    case 'subtopic':
      return QUESTION_BANK.filter((q) => q.subtopic === config.scope)
    case 'mixed':
    default:
      return QUESTION_BANK
  }
}

/** Build a randomized question set sized to the requested count (capped by pool). */
export function buildQuiz(config: QuizConfig): Question[] {
  const pool = poolForConfig(config)
  return shuffle(pool).slice(0, Math.min(config.count, pool.length))
}

export interface SectionScore {
  sectionId: string
  name: string
  color: string
  correct: number
  total: number
}

export interface QuizScore {
  correct: number
  total: number
  /** Percentage 0–100, rounded. */
  percent: number
  sectionScores: SectionScore[]
}

/** Score an attempt: overall + per-section breakdown (only sections present). */
export function scoreQuiz(questions: Question[], answers: AnswerRecord[]): QuizScore {
  const byId = new Map(answers.map((a) => [a.questionId, a.selectedIndex]))

  let correct = 0
  const perSection = new Map<string, { correct: number; total: number }>()

  for (const q of questions) {
    const selected = byId.get(q.id) ?? null
    const isCorrect = selected === q.correctIndex
    if (isCorrect) correct++

    const bucket = perSection.get(q.section) ?? { correct: 0, total: 0 }
    bucket.total++
    if (isCorrect) bucket.correct++
    perSection.set(q.section, bucket)
  }

  // Preserve syllabus order in the breakdown.
  const sectionScores: SectionScore[] = SYLLABUS.filter((s) => perSection.has(s.id)).map(
    (s) => {
      const b = perSection.get(s.id)!
      return { sectionId: s.id, name: s.name, color: s.color, correct: b.correct, total: b.total }
    },
  )

  const total = questions.length
  return {
    correct,
    total,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    sectionScores,
  }
}

export interface SubtopicScore {
  subtopicId: string
  name: string
  sectionId: string
  sectionName: string
  color: string
  correct: number
  total: number
  percent: number
}

/** Per-subtopic accuracy, used to surface the weakest areas after a mock test. */
export function scoreBySubtopic(
  questions: Question[],
  answers: AnswerRecord[],
): SubtopicScore[] {
  const byId = new Map(answers.map((a) => [a.questionId, a.selectedIndex]))
  const buckets = new Map<string, { correct: number; total: number }>()

  for (const q of questions) {
    const b = buckets.get(q.subtopic) ?? { correct: 0, total: 0 }
    b.total++
    if ((byId.get(q.id) ?? null) === q.correctIndex) b.correct++
    buckets.set(q.subtopic, b)
  }

  const result: SubtopicScore[] = []
  for (const section of SYLLABUS) {
    for (const sub of section.subsections) {
      const b = buckets.get(sub.id)
      if (!b) continue
      result.push({
        subtopicId: sub.id,
        name: sub.name,
        sectionId: section.id,
        sectionName: section.name,
        color: section.color,
        correct: b.correct,
        total: b.total,
        percent: Math.round((b.correct / b.total) * 100),
      })
    }
  }
  return result
}

/** Seconds allotted per question in timed mode. */
export const SECONDS_PER_QUESTION = 60

/** Human-readable mm:ss from a number of seconds. */
export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
