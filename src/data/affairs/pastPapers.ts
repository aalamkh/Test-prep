export interface PaperSet {
  id: string
  title: string
  /** Deterministic seed → a stable, distinct 100-question paper. */
  seed: number
  total: number
  minutes: number
}

// Each set draws from the vetted question bank in the real FIA weighting; the
// seed makes the selection stable and distinct across sets.
export const PAST_PAPERS: PaperSet[] = [
  { id: 'set-1', title: 'Set 1', seed: 101, total: 100, minutes: 120 },
  { id: 'set-2', title: 'Set 2', seed: 202, total: 100, minutes: 120 },
  { id: 'set-3', title: 'Set 3', seed: 303, total: 100, minutes: 120 },
]
