export * from './types'
export { AFFAIRS_NOTES, AFFAIRS_MCQS } from './currentAffairs'
export { TIMELINE } from './timeline'
export { BRIEFS } from './briefs'

import { AFFAIRS_NOTES } from './currentAffairs'

/** Distinct years present in the current-affairs notes, newest first. */
export const AFFAIRS_YEARS = Array.from(new Set(AFFAIRS_NOTES.map((n) => n.year))).sort(
  (a, b) => Number(b) - Number(a),
)
