import { AppProvider, useApp } from './context/AppContext'
import { AppShell } from './components/layout/AppShell'
import { Dashboard } from './components/dashboard/Dashboard'
import {
  Quizzes,
  MockTests,
  Notes,
  EnglishMastery,
  CurrentAffairs,
  DeepDive,
  PastPapers,
  Journal,
  Progress,
} from './components/modules'

function ActiveModule() {
  const { activeModule } = useApp()

  switch (activeModule) {
    case 'dashboard':
      return <Dashboard />
    case 'quizzes':
      return <Quizzes />
    case 'mock-tests':
      return <MockTests />
    case 'notes':
      return <Notes />
    case 'english-mastery':
      return <EnglishMastery />
    case 'current-affairs':
      return <CurrentAffairs />
    case 'deep-dive':
      return <DeepDive />
    case 'past-papers':
      return <PastPapers />
    case 'journal':
      return <Journal />
    case 'progress':
      return <Progress />
    default:
      return <Dashboard />
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <ActiveModule />
      </AppShell>
    </AppProvider>
  )
}
