import type { Question } from '../types'
import { QUESTION_BANK } from './questions'
import { ENGLISH_SUBMODULES } from './english'
import { DEEP_SUBMODULES } from './deepdive'
import { AFFAIRS_MCQS } from './affairs'
import type { EnglishMCQ } from './english/types'

// ───────────────────────────────────────────────────────────────────────────
// The unified question bank. It folds every module's MCQs into one `Question[]`
// tagged with syllabus sections/subtopics, so the simulator, adaptive engine,
// spaced-repetition and analytics can all treat the entire corpus uniformly.
//
// Auxiliary banks are mapped onto the closest existing syllabus subtopic (the
// real FIA paper folds Current Affairs and FIA-specific GK into General
// Knowledge / Pakistan Studies), preserving the exact 5-section weighting.
// ───────────────────────────────────────────────────────────────────────────

interface Tag {
  section: string
  subtopic: string
}

// English Mastery group → english subtopic.
function englishTag(group: string): Tag {
  switch (group) {
    case 'vocabulary':
      return { section: 'english', subtopic: 'sentence-equivalence' }
    case 'writing':
      return { section: 'english', subtopic: 'comprehension' }
    default: // grammar + sentence-level → usage/completion
      return { section: 'english', subtopic: 'text-completion' }
  }
}

// Deep-dive sub-module → syllabus tag.
const DEEP_TAGS: Record<string, Tag> = {
  'fia-act-1974': { section: 'pakistan-studies', subtopic: 'history-culture' },
  'pak-geography-gk': { section: 'pakistan-studies', subtopic: 'geography' },
  'pak-history-gk': { section: 'pakistan-studies', subtopic: 'history-culture' },
  'pak-symbols-firsts': { section: 'pakistan-studies', subtopic: 'history-culture' },
  'everyday-science': { section: 'general-knowledge', subtopic: 'science' },
  'computers-fundamentals': { section: 'general-knowledge', subtopic: 'computers-ai' },
  'ai-genai': { section: 'general-knowledge', subtopic: 'computers-ai' },
}

// Date/name/statistics-heavy deep-dive topics: flag for verification in
// AI-generated practice papers.
const FACTUAL_DEEP = new Set(['fia-act-1974', 'pak-history-gk', 'pak-symbols-firsts'])

function adapt(mcq: EnglishMCQ, idPrefix: string, tag: Tag, verify = false): Question {
  return {
    id: `${idPrefix}-${mcq.id}`,
    section: tag.section,
    subtopic: tag.subtopic,
    difficulty: 'medium',
    passage: mcq.passage,
    question: mcq.question,
    options: mcq.options,
    correctIndex: mcq.correctIndex,
    explanation: mcq.explanation,
    verify,
  }
}

const ADAPTED_ENGLISH: Question[] = ENGLISH_SUBMODULES.flatMap((m) =>
  m.mcqs.map((q) => adapt(q, 'em', englishTag(m.group))),
)

const ADAPTED_DEEP: Question[] = DEEP_SUBMODULES.flatMap((m) =>
  m.mcqs.map((q) =>
    adapt(
      q,
      'dd',
      DEEP_TAGS[m.id] ?? { section: 'general-knowledge', subtopic: 'world-affairs' },
      FACTUAL_DEEP.has(m.id),
    ),
  ),
)

// Current Affairs → General Knowledge / World Affairs.
const ADAPTED_AFFAIRS: Question[] = AFFAIRS_MCQS.map((q) => ({
  id: `aff-${q.id}`,
  section: 'general-knowledge',
  subtopic: 'world-affairs',
  difficulty: 'medium' as const,
  question: q.question,
  options: q.options,
  correctIndex: q.correctIndex,
  explanation: q.explanation,
  verify: true, // current affairs are inherently time-sensitive
}))

/** Every question across all modules, in one syllabus-tagged pool. */
export const UNIFIED_BANK: Question[] = [
  ...QUESTION_BANK,
  ...ADAPTED_ENGLISH,
  ...ADAPTED_DEEP,
  ...ADAPTED_AFFAIRS,
]

export const UNIFIED_BANK_SIZE = UNIFIED_BANK.length
