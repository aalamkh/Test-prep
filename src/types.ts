// ───────────────────────────────────────────────────────────────────────────
// Shared domain types for the FIA CBT Prep app.
// Kept framework-agnostic so quizzes, mock tests, notes, journal and progress
// modules (added in later steps) can all share one vocabulary.
// ───────────────────────────────────────────────────────────────────────────

/** Stable identifier for each of the six navigable modules. */
export type ModuleId =
  | 'dashboard'
  | 'quizzes'
  | 'mock-tests'
  | 'notes'
  | 'english-mastery'
  | 'current-affairs'
  | 'deep-dive'
  | 'past-papers'
  | 'journal'
  | 'progress'

/** A leaf topic inside a section, carrying its own exam weighting (%). */
export interface Subsection {
  id: string
  name: string
  /** Percentage of the WHOLE exam this topic contributes (e.g. 15 = 15%). */
  weight: number
}

/** A top-level syllabus section (e.g. General Knowledge). */
export interface Section {
  id: string
  name: string
  /** Percentage of the whole exam (sum of its subsections). */
  weight: number
  /** Tailwind-friendly hex used for charts/accents so a section reads consistently. */
  color: string
  subsections: Subsection[]
}

// ───────────────────────────────────────────────────────────────────────────
// Question bank + quiz types
// ───────────────────────────────────────────────────────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard'

/** A single multiple-choice question. `section`/`subtopic` reference syllabus ids. */
export interface Question {
  id: string
  section: string
  subtopic: string
  difficulty: Difficulty
  /** Optional shared passage (used by reading comprehension questions). */
  passage?: string
  question: string
  /** Exactly four options. */
  options: [string, string, string, string]
  /** Index (0–3) of the correct option. -1 means "answer not marked" (imported papers). */
  correctIndex: number
  explanation: string
  /** Factual question whose specifics should be independently confirmed. */
  verify?: boolean
}

/** Posts an authentic past paper may target. */
export type PaperPost = 'AD' | 'Inspector' | 'Sub-Inspector' | 'ASI' | 'Constable'

/** A real, user-imported past paper. Treated as ground truth — never altered. */
export interface ImportedPaper {
  id: string
  post: PaperPost
  year: string
  /** Provenance — where the user obtained this paper. */
  source: string
  importedAt: number
  questions: Question[]
}

/** Quiz configuration chosen on the setup screen. */
export interface QuizConfig {
  /** A subtopic id, a section id, or 'mixed' for the whole bank. */
  scope: string
  scopeKind: 'mixed' | 'section' | 'subtopic'
  count: number
  timed: boolean
  /** 'instant' reveals correctness per question; 'review' defers it to the end. */
  feedback: 'instant' | 'review'
}

/** A user's answer to one question within an attempt. */
export interface AnswerRecord {
  questionId: string
  /** Index the user selected, or null if skipped. */
  selectedIndex: number | null
}

/** A single daily study-journal entry. */
export interface JournalEntry {
  id: string
  /** ISO calendar date, YYYY-MM-DD (local). */
  date: string
  /** Free text describing what was studied. */
  topics: string
  /** Time spent, in minutes. */
  minutes: number
  /** Per-section confidence, 1–5. A section is "studied" if it has a rating. */
  confidence: Record<string, number>
  /** Free-text reflection (rendered with tap-to-define). */
  reflection: string
}

/** A study note belonging to a section/subtopic. */
export interface Note {
  id: string
  section: string
  subtopic: string
  title: string
  /** One-line orientation shown under the title. */
  summary: string
  /** Concise, exam-focused key points (each rendered with tap-to-define). */
  points: string[]
}

/** Configuration for a full-length mock test. */
export interface MockConfig {
  totalQuestions: number
  durationMinutes: number
}

/**
 * A completed attempt (quiz or mock), recorded in memory so the Progress module
 * can chart performance over time. Holds the full question set + answers so an
 * attempt can also be re-reviewed.
 */
export interface Attempt {
  id: string
  kind: 'quiz' | 'mock'
  /** Epoch milliseconds when the attempt finished. */
  timestamp: number
  /** Human-readable label, e.g. "Mock Test" or "Quiz · English". */
  label: string
  questions: Question[]
  answers: AnswerRecord[]
  /** Seconds spent on the attempt (mock tests track this; quizzes may omit). */
  durationSeconds?: number
}
