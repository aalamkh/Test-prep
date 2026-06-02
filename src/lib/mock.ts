import type { Question } from '../types'
import { SYLLABUS } from '../data/syllabus'
import { QUESTION_BANK } from '../data/questions'
import { shuffle } from './quiz'

// ───────────────────────────────────────────────────────────────────────────
// Mock-test construction. Builds a full-length paper that mirrors the syllabus
// weightings exactly, drawing unique questions from the bank (no repeats).
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_MOCK_QUESTIONS = 100
export const DEFAULT_MOCK_MINUTES = 120

/** A flat list of every subtopic with its whole-exam weight and parent section. */
const SUBTOPICS = SYLLABUS.flatMap((s) =>
  s.subsections.map((sub) => ({ ...sub, sectionId: s.id })),
)

export interface Allocation {
  subtopicId: string
  sectionId: string
  name: string
  count: number
}

/**
 * Distribute `total` questions across subtopics proportionally to their weight,
 * using the largest-remainder method so the parts sum exactly to `total`. Each
 * allocation is then capped at the number of questions actually available.
 */
export function allocate(total: number, pool: Question[] = QUESTION_BANK): Allocation[] {
  // Weights sum to 100, so exact share = total * weight / 100.
  const rows = SUBTOPICS.map((sub) => {
    const exact = (total * sub.weight) / 100
    const floor = Math.floor(exact)
    return { sub, exact, floor, remainder: exact - floor }
  })

  let assigned = rows.reduce((n, r) => n + r.floor, 0)
  let remaining = total - assigned

  // Hand out the leftover seats to the largest fractional remainders first.
  const order = [...rows].sort((a, b) => b.remainder - a.remainder)
  for (const row of order) {
    if (remaining <= 0) break
    row.floor += 1
    remaining--
  }

  return rows.map((r) => {
    const available = pool.filter((q) => q.subtopic === r.sub.id).length
    return {
      subtopicId: r.sub.id,
      sectionId: r.sub.sectionId,
      name: r.sub.name,
      count: Math.min(r.floor, available),
    }
  })
}

/** Order questions by syllabus section, then subtopic, for a coherent exam flow. */
function orderBySyllabus(questions: Question[]): Question[] {
  const sectionOrder = new Map(SYLLABUS.map((s, i) => [s.id, i]))
  const subtopicOrder = new Map(SUBTOPICS.map((s, i) => [s.id, i]))
  return questions.slice().sort((a, b) => {
    const sa = sectionOrder.get(a.section)! - sectionOrder.get(b.section)!
    if (sa !== 0) return sa
    return subtopicOrder.get(a.subtopic)! - subtopicOrder.get(b.subtopic)!
  })
}

/**
 * Build a mock test: pick the allocated number of unique questions per subtopic,
 * then order them by section (then subtopic) so the paper flows like the syllabus.
 */
export function buildMockTest(
  total: number = DEFAULT_MOCK_QUESTIONS,
  pool: Question[] = QUESTION_BANK,
): Question[] {
  const allocations = allocate(total, pool)
  const picked: Question[] = []
  for (const alloc of allocations) {
    const sub = pool.filter((q) => q.subtopic === alloc.subtopicId)
    picked.push(...shuffle(sub).slice(0, alloc.count))
  }
  return orderBySyllabus(picked)
}

// Deterministic RNG (mulberry32) so each past-paper "Set" is stable across runs.
function mulberry32(seed: number) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffleWith<T>(input: readonly T[], rng: () => number): T[] {
  const arr = input.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Build a deterministic past-paper set from the vetted question bank. The same
 * `seed` always yields the same 100-question paper in the real weighting, with
 * no repeats within the paper. Different seeds → different "Set 1/2/3" papers.
 */
export function buildPaper(
  seed: number,
  total: number = DEFAULT_MOCK_QUESTIONS,
  pool: Question[] = QUESTION_BANK,
): Question[] {
  const rng = mulberry32((seed * 2654435761) >>> 0 || 1)
  const allocations = allocate(total, pool)
  const picked: Question[] = []
  for (const alloc of allocations) {
    const sub = pool.filter((q) => q.subtopic === alloc.subtopicId)
    picked.push(...shuffleWith(sub, rng).slice(0, alloc.count))
  }
  return orderBySyllabus(picked)
}

/** Total questions a given target actually yields (after availability caps). */
export function feasibleTotal(total: number, pool: Question[] = QUESTION_BANK): number {
  return allocate(total, pool).reduce((n, a) => n + a.count, 0)
}
