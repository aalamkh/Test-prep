import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Attempt, ImportedPaper, JournalEntry, ModuleId } from '../types'

// ───────────────────────────────────────────────────────────────────────────
// Single in-memory store for the whole app (no persistence by design).
// Holds navigation state and the log of completed attempts (quizzes + mocks);
// notes, journal entries and progress views read from this same provider so
// every module shares one source of truth.
// ───────────────────────────────────────────────────────────────────────────

interface AppState {
  activeModule: ModuleId
  setActiveModule: (id: ModuleId) => void
  /** Completed quiz/mock attempts, newest first. */
  attempts: Attempt[]
  recordAttempt: (attempt: Attempt) => void
  /** Ids of notes the user has marked as reviewed. */
  reviewedNotes: Set<string>
  toggleNoteReviewed: (noteId: string) => void
  /** Study-journal entries, newest first. */
  journalEntries: JournalEntry[]
  addJournalEntry: (entry: JournalEntry) => void
  deleteJournalEntry: (id: string) => void
  /** User-imported authentic past papers (ground truth), newest first. */
  importedPapers: ImportedPaper[]
  addImportedPaper: (paper: ImportedPaper) => void
  deleteImportedPaper: (id: string) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard')
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [reviewedNotes, setReviewedNotes] = useState<Set<string>>(new Set())
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([])
  const [importedPapers, setImportedPapers] = useState<ImportedPaper[]>([])

  const recordAttempt = useCallback((attempt: Attempt) => {
    setAttempts((prev) => [attempt, ...prev])
  }, [])

  const toggleNoteReviewed = useCallback((noteId: string) => {
    setReviewedNotes((prev) => {
      const next = new Set(prev)
      if (next.has(noteId)) next.delete(noteId)
      else next.add(noteId)
      return next
    })
  }, [])

  const addJournalEntry = useCallback((entry: JournalEntry) => {
    // Keep newest first; sort by date then insertion so same-day entries stack.
    setJournalEntries((prev) =>
      [entry, ...prev].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    )
  }, [])

  const deleteJournalEntry = useCallback((id: string) => {
    setJournalEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const addImportedPaper = useCallback((paper: ImportedPaper) => {
    setImportedPapers((prev) => [paper, ...prev])
  }, [])

  const deleteImportedPaper = useCallback((id: string) => {
    setImportedPapers((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const value = useMemo<AppState>(
    () => ({
      activeModule,
      setActiveModule,
      attempts,
      recordAttempt,
      reviewedNotes,
      toggleNoteReviewed,
      journalEntries,
      addJournalEntry,
      deleteJournalEntry,
      importedPapers,
      addImportedPaper,
      deleteImportedPaper,
    }),
    [
      activeModule,
      attempts,
      recordAttempt,
      reviewedNotes,
      toggleNoteReviewed,
      journalEntries,
      addJournalEntry,
      deleteJournalEntry,
      importedPapers,
      addImportedPaper,
      deleteImportedPaper,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within <AppProvider>')
  return ctx
}
