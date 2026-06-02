import type { EnglishGroup, EnglishSubModule } from './types'
import { GRAMMAR } from './grammar'
import { SENTENCE } from './sentence'
import { VOCABULARY } from './vocabulary'
import { WRITING } from './writing'

export * from './types'

/** Every English Mastery sub-module, across all four groups. */
export const ENGLISH_SUBMODULES: EnglishSubModule[] = [
  ...GRAMMAR,
  ...SENTENCE,
  ...VOCABULARY,
  ...WRITING,
]

/** Sub-modules belonging to a given group, in declared order. */
export function submodulesByGroup(group: EnglishGroup): EnglishSubModule[] {
  return ENGLISH_SUBMODULES.filter((m) => m.group === group)
}

/** Total MCQs across the whole module. */
export const TOTAL_ENGLISH_MCQS = ENGLISH_SUBMODULES.reduce((n, m) => n + m.mcqs.length, 0)
