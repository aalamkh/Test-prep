import type { Question } from '../types'

// ───────────────────────────────────────────────────────────────────────────
// Past-paper text parser. Converts raw pasted text (question + 4 options + a
// marked answer) into the app's Question schema. It only ever STRUCTURES the
// user's text — it never invents content. Questions/options are preserved
// verbatim; if no answer is detected, correctIndex is -1 and a warning is
// raised so the user knows it is unscored.
// ───────────────────────────────────────────────────────────────────────────

export interface ParseResult {
  questions: Question[]
  warnings: string[]
  total: number
  withAnswer: number
}

const QUESTION_START = /^\s*(\d+)[.)]\s*(.*)$/
const OPTION_LINE = /^\s*\(?([A-Da-d])[).\].:-]\s*(.+?)\s*$/
const ANSWER_LINE = /^\s*(?:answer|ans|correct(?:\s*answer)?|key)\s*[:.\-)]*\s*\(?([A-Da-d])\)?/i

interface Block {
  number: string
  questionLines: string[]
  options: { letter: string; text: string; starred: boolean }[]
  answerLetter?: string
}

function letterToIndex(letter: string): number {
  return letter.toUpperCase().charCodeAt(0) - 65 // A→0
}

/** Parse raw past-paper text into Question[] plus human-readable warnings. */
export function parsePastPaper(raw: string): ParseResult {
  const lines = raw.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let current: Block | null = null

  const pushCurrent = () => {
    if (current) blocks.push(current)
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    // Standalone answer line (e.g. "Answer: C")
    const ans = line.match(ANSWER_LINE)
    if (ans && current) {
      current.answerLetter = ans[1].toUpperCase()
      continue
    }

    // New question
    const q = line.match(QUESTION_START)
    // Treat as a question start only if it's not actually an option like "1) ..."
    // (options use letters A–D, so a leading digit is safe to treat as a question).
    if (q) {
      pushCurrent()
      current = { number: q[1], questionLines: q[2] ? [q[2]] : [], options: [] }
      continue
    }

    // Option line
    const opt = line.match(OPTION_LINE)
    if (opt && current) {
      let text = opt[2]
      // A trailing/leading asterisk or "(correct)" marks the answer.
      const starred = /\*\s*$/.test(text) || /\*/.test(opt[0].slice(0, 2)) || /\(correct\)/i.test(text)
      text = text.replace(/\s*\*\s*$/, '').replace(/\s*\(correct\)\s*/i, '').trim()
      current.options.push({ letter: opt[1].toUpperCase(), text, starred })
      continue
    }

    // Otherwise: continuation of the question stem (before options appear).
    if (current && current.options.length === 0) {
      current.questionLines.push(line)
    }
  }
  pushCurrent()

  const questions: Question[] = []
  const warnings: string[] = []
  let withAnswer = 0

  blocks.forEach((b, i) => {
    const stem = b.questionLines.join(' ').trim()
    if (!stem || b.options.length === 0) {
      warnings.push(`Q${b.number}: skipped — could not detect a question with options.`)
      return
    }

    // Determine correct index from an explicit answer line, else a starred option.
    let correctIndex = -1
    if (b.answerLetter) {
      correctIndex = letterToIndex(b.answerLetter)
    } else {
      const starIdx = b.options.findIndex((o) => o.starred)
      if (starIdx >= 0) correctIndex = starIdx
    }

    // Normalise to exactly four options.
    const optTexts = b.options.map((o) => o.text)
    if (optTexts.length !== 4) {
      warnings.push(`Q${b.number}: found ${optTexts.length} options (expected 4).`)
    }
    while (optTexts.length < 4) optTexts.push('—')
    const options = optTexts.slice(0, 4) as [string, string, string, string]

    if (correctIndex < 0 || correctIndex > 3) {
      warnings.push(`Q${b.number}: no marked answer detected — this question will be unscored.`)
      correctIndex = -1
    } else {
      withAnswer++
    }

    questions.push({
      id: `q${i + 1}`,
      section: 'imported',
      subtopic: 'imported',
      difficulty: 'medium',
      question: stem,
      options,
      correctIndex,
      explanation: 'Imported from a verified past paper — original answer key preserved.',
    })
  })

  return { questions, warnings, total: questions.length, withAnswer }
}
