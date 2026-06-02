import type { ModuleId } from '../types'
import type { ReactNode } from 'react'
import {
  DashboardIcon,
  QuizIcon,
  MockTestIcon,
  NotesIcon,
  JournalIcon,
  ProgressIcon,
  EnglishIcon,
  AffairsIcon,
  DeepDiveIcon,
  PastPapersIcon,
} from '../components/icons'

export interface NavItem {
  id: ModuleId
  label: string
  /** Short helper shown under the label on wider sidebars. */
  hint: string
  icon: ReactNode
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', hint: 'Overview & syllabus', icon: <DashboardIcon /> },
  { id: 'quizzes', label: 'Quizzes', hint: 'Practice by topic', icon: <QuizIcon /> },
  { id: 'mock-tests', label: 'Mock Tests', hint: 'Full timed exams', icon: <MockTestIcon /> },
  { id: 'notes', label: 'Notes', hint: 'Study material', icon: <NotesIcon /> },
  { id: 'english-mastery', label: 'English Mastery', hint: 'Grammar & vocab drills', icon: <EnglishIcon /> },
  { id: 'current-affairs', label: 'Current Affairs', hint: 'CA, dates & past papers', icon: <AffairsIcon /> },
  { id: 'deep-dive', label: 'FIA & GK Deep Dive', hint: 'FIA Act, GK, science, IT', icon: <DeepDiveIcon /> },
  { id: 'past-papers', label: 'Past Papers', hint: 'Imported & AI practice', icon: <PastPapersIcon /> },
  { id: 'journal', label: 'Journal', hint: 'Reflect & log', icon: <JournalIcon /> },
  { id: 'progress', label: 'Progress', hint: 'Track readiness', icon: <ProgressIcon /> },
]
