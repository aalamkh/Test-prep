import { lazy, Suspense } from 'react'
import { QuizModule } from '../quiz/QuizModule'
import { MockModule } from '../mock/MockModule'
import { NotesModule } from '../notes/NotesModule'
import { EnglishMasteryModule } from '../english/EnglishMasteryModule'
import { AffairsModule } from '../affairs/AffairsModule'
import { DeepDiveModule } from '../deepdive/DeepDiveModule'
import { PastPapersModule } from '../pastpapers/PastPapersModule'
import { JournalModule } from '../journal/JournalModule'

// Progress pulls in the (heavy) recharts library, so it is code-split and only
// loaded when the user actually opens the module.
const ProgressModule = lazy(() =>
  import('../progress/ProgressModule').then((m) => ({ default: m.ProgressModule })),
)

// Thin module-view wrappers mapped from the navigation switch in App.tsx.
// Every module is now fully implemented.

export function Quizzes() {
  return <QuizModule />
}

export function MockTests() {
  return <MockModule />
}

export function Notes() {
  return <NotesModule />
}

export function EnglishMastery() {
  return <EnglishMasteryModule />
}

export function CurrentAffairs() {
  return <AffairsModule />
}

export function DeepDive() {
  return <DeepDiveModule />
}

export function PastPapers() {
  return <PastPapersModule />
}

export function Journal() {
  return <JournalModule />
}

export function Progress() {
  return (
    <Suspense
      fallback={<div className="px-8 py-8 text-sm text-navy-500">Loading analytics…</div>}
    >
      <ProgressModule />
    </Suspense>
  )
}
