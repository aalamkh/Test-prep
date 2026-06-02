import { useState } from 'react'
import type { AnswerRecord, Question, QuizConfig } from '../../types'
import { buildQuiz } from '../../lib/quiz'
import { SYLLABUS } from '../../data/syllabus'
import { useApp } from '../../context/AppContext'
import { QuizSetup } from './QuizSetup'
import { QuizRunner } from './QuizRunner'
import { QuizResults } from './QuizResults'

/** Build a readable label for an attempt from its quiz scope. */
function quizLabel(config: QuizConfig): string {
  if (config.scopeKind === 'mixed') return 'Quiz · Mixed'
  for (const section of SYLLABUS) {
    if (config.scopeKind === 'section' && section.id === config.scope) {
      return `Quiz · ${section.name}`
    }
    const sub = section.subsections.find((s) => s.id === config.scope)
    if (sub) return `Quiz · ${sub.name}`
  }
  return 'Quiz'
}

type Phase =
  | { kind: 'setup' }
  | { kind: 'active'; config: QuizConfig; questions: Question[] }
  | { kind: 'results'; questions: Question[]; answers: AnswerRecord[] }

/** Orchestrates the quiz lifecycle: setup → active → results. */
export function QuizModule() {
  const { recordAttempt } = useApp()
  const [phase, setPhase] = useState<Phase>({ kind: 'setup' })

  const start = (config: QuizConfig) => {
    const questions = buildQuiz(config)
    if (questions.length === 0) return
    setPhase({ kind: 'active', config, questions })
  }

  const finish = (answers: AnswerRecord[]) => {
    if (phase.kind !== 'active') return
    recordAttempt({
      id: `quiz-${Date.now()}`,
      kind: 'quiz',
      timestamp: Date.now(),
      label: quizLabel(phase.config),
      questions: phase.questions,
      answers,
    })
    setPhase({ kind: 'results', questions: phase.questions, answers })
  }

  const reset = () => setPhase({ kind: 'setup' })

  switch (phase.kind) {
    case 'setup':
      return <QuizSetup onStart={start} />
    case 'active':
      return (
        <QuizRunner
          questions={phase.questions}
          config={phase.config}
          onFinish={finish}
          onQuit={reset}
        />
      )
    case 'results':
      return (
        <QuizResults
          questions={phase.questions}
          answers={phase.answers}
          onNewQuiz={reset}
        />
      )
  }
}
