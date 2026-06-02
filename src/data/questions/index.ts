import type { Question } from '../../types'
import { GENERAL_KNOWLEDGE } from './generalKnowledge'
import { ENGLISH } from './english'
import { MATHEMATICS } from './mathematics'
import { PAKISTAN_STUDIES } from './pakistanStudies'
import { ISLAMIAT } from './islamiat'

/** The complete question bank, combined from every section. */
export const QUESTION_BANK: Question[] = [
  ...GENERAL_KNOWLEDGE,
  ...ENGLISH,
  ...MATHEMATICS,
  ...PAKISTAN_STUDIES,
  ...ISLAMIAT,
]

/** How many questions exist for a given section id. */
export function countBySection(sectionId: string): number {
  return QUESTION_BANK.filter((q) => q.section === sectionId).length
}

/** How many questions exist for a given subtopic id. */
export function countBySubtopic(subtopicId: string): number {
  return QUESTION_BANK.filter((q) => q.subtopic === subtopicId).length
}
