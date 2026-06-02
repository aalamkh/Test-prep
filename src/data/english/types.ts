// ───────────────────────────────────────────────────────────────────────────
// Types for the English Mastery module — a self-contained learning system,
// separate from the exam question bank. Every text field is rendered through
// <SmartText> in the UI, so the deliberately advanced vocabulary is tappable.
// ───────────────────────────────────────────────────────────────────────────

export type EnglishGroup = 'grammar' | 'sentence' | 'vocabulary' | 'writing'

export interface EnglishMCQ {
  id: string
  /** Optional shared passage (reading comprehension). */
  passage?: string
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
}

/** A block of note content. Tables render as real HTML <table>s. */
export type NoteBlock =
  | { kind: 'para'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { kind: 'example'; label: string; text: string }

export interface EnglishSubModule {
  id: string
  group: EnglishGroup
  title: string
  /** One-line description shown in the sub-module picker. */
  blurb: string
  notes: NoteBlock[]
  mcqs: EnglishMCQ[]
}

export interface EnglishGroupDef {
  id: EnglishGroup
  title: string
  hint: string
}

export const ENGLISH_GROUPS: EnglishGroupDef[] = [
  { id: 'grammar', title: 'Grammar Foundations', hint: 'Parts of speech, tenses, agreement' },
  { id: 'sentence', title: 'Sentence-Level Skills', hint: 'Speech, voice, error-spotting' },
  { id: 'vocabulary', title: 'Vocabulary', hint: 'Synonyms, idioms, usage' },
  { id: 'writing', title: 'Writing & Comprehension', hint: 'Précis & reading' },
]
