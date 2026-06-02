import type { Section } from '../types'

// ───────────────────────────────────────────────────────────────────────────
// FIA Computer-Based Test syllabus — exact weightings.
// Section weight == sum of its subsection weights; both are % of the WHOLE exam.
// Colors are chosen to sit on the deep navy/slate surface and stay distinct in
// the weighted breakdown chart.
// ───────────────────────────────────────────────────────────────────────────

export const SYLLABUS: Section[] = [
  {
    id: 'general-knowledge',
    name: 'General Knowledge',
    weight: 40,
    color: '#3c629d', // navy-500
    subsections: [
      { id: 'analytical-reasoning', name: 'Analytical Reasoning', weight: 15 },
      { id: 'computers-ai', name: 'Computers & AI', weight: 9 },
      { id: 'world-affairs', name: 'World Affairs', weight: 8 },
      { id: 'science', name: 'Science', weight: 8 },
    ],
  },
  {
    id: 'english',
    name: 'English',
    weight: 30,
    color: '#2f8f83', // teal
    subsections: [
      { id: 'comprehension', name: 'Comprehension', weight: 10 },
      { id: 'text-completion', name: 'Text Completion', weight: 10 },
      { id: 'sentence-equivalence', name: 'Sentence Equivalence', weight: 10 },
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    weight: 10,
    color: '#d4af37', // accent gold
    subsections: [
      { id: 'word-problems', name: 'Word Problems', weight: 5 },
      { id: 'probability-statistics', name: 'Probability / Statistics', weight: 3 },
      { id: 'discrete-math', name: 'Discrete Math', weight: 2 },
    ],
  },
  {
    id: 'pakistan-studies',
    name: 'Pakistan Studies',
    weight: 10,
    color: '#0d7a4f', // pakistan green
    subsections: [
      { id: 'history-culture', name: 'History & Culture', weight: 4 },
      { id: 'economy', name: 'Economy', weight: 3 },
      { id: 'geography', name: 'Geography', weight: 3 },
    ],
  },
  {
    id: 'islamiat',
    name: 'Islamiat',
    weight: 10,
    color: '#7a5cc4', // muted violet
    subsections: [
      { id: 'seerat-un-nabi', name: 'Seerat-un-Nabi', weight: 4 },
      { id: 'articles-of-faith', name: 'Articles of Faith', weight: 3 },
      { id: 'pillar-of-islam', name: 'Pillar of Islam', weight: 3 },
    ],
  },
]

/** Total exam weight — should equal 100. Exposed for sanity checks/labels. */
export const TOTAL_WEIGHT = SYLLABUS.reduce((sum, s) => sum + s.weight, 0)
