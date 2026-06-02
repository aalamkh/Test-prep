// ───────────────────────────────────────────────────────────────────────────
// Types for the Current Affairs & Past Papers module.
// Accuracy convention: any point whose recency/specifics are not fully certain
// is prefixed inline with "⚠️ VERIFY" in the data and rendered in a warning style.
// ───────────────────────────────────────────────────────────────────────────

export type AffairsArena = 'pakistan' | 'international'

export interface AffairsNote {
  id: string
  arena: AffairsArena
  year: string
  title: string
  /** Each point is a concise fact; lines beginning "⚠️ VERIFY" are flagged. */
  points: string[]
}

export interface AffairsMCQ {
  id: string
  year: string
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
}

export type TimelineCategory = 'national-day' | 'organization' | 'treaty-war' | 'recent'

export interface TimelineEvent {
  id: string
  /** Display date label, e.g. "14 Aug 1947" or "Aug–Sep 2025". */
  date: string
  /** Numeric sort key (YYYY or YYYYMMDD) for chronological ordering. */
  sortKey: number
  title: string
  category: TimelineCategory
  detail: string
  /** True if the fact should be independently confirmed. */
  verify?: boolean
}

export interface AnalyticalBrief {
  id: string
  title: string
  /** The issue/question being analysed. */
  issue: string
  /** Cause → effect → significance reasoning points. */
  analysis: string[]
}

export const TIMELINE_CATEGORIES: { id: TimelineCategory; label: string }[] = [
  { id: 'national-day', label: 'National Days' },
  { id: 'organization', label: 'Organizations' },
  { id: 'treaty-war', label: 'Treaties & Wars' },
  { id: 'recent', label: 'Recent Events' },
]
