import { useApp } from '../../context/AppContext'
import { SYLLABUS } from '../../data/syllabus'
import { PageHeader } from '../ui/PageHeader'
import { StatCard } from './StatCard'
import { SyllabusBreakdown } from './SyllabusBreakdown'
import { FeaturedPassage } from './FeaturedPassage'
import { DashboardIcon, QuizIcon, MockTestIcon, ProgressIcon } from '../icons'

export function Dashboard() {
  const { setActiveModule } = useApp()

  const totalTopics = SYLLABUS.reduce((n, s) => n + s.subsections.length, 0)
  const heaviest = SYLLABUS.reduce((a, b) => (b.weight > a.weight ? b : a))

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Welcome back"
        subtitle="Your command center for FIA Computer-Based Test preparation. Review the syllabus, then drill the topics that carry the most marks."
        actions={
          <button
            onClick={() => setActiveModule('mock-tests')}
            className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white shadow-card transition-colors hover:bg-navy-700"
          >
            Start a mock test
          </button>
        }
      />

      {/* Top stats */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Sections"
          value={SYLLABUS.length}
          sub="Core syllabus areas"
          icon={<DashboardIcon />}
        />
        <StatCard
          label="Topics"
          value={totalTopics}
          sub="Across all sections"
          icon={<QuizIcon />}
        />
        <StatCard
          label="Highest weight"
          value={`${heaviest.weight}%`}
          sub={heaviest.name}
          icon={<ProgressIcon />}
        />
        <StatCard
          label="Passing target"
          value="50%"
          sub="Aim well above to be safe"
          icon={<MockTestIcon />}
        />
      </div>

      {/* Syllabus weighted breakdown */}
      <div className="mt-6">
        <SyllabusBreakdown />
      </div>

      {/* Tap-to-define reading passage */}
      <div className="mt-6">
        <FeaturedPassage />
      </div>

      {/* Quick links into the other modules */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <QuickLink
          title="Practice quizzes"
          desc="Short, topic-focused drills to build accuracy."
          cta="Open quizzes"
          onClick={() => setActiveModule('quizzes')}
        />
        <QuickLink
          title="Study notes"
          desc="Condensed material for every section."
          cta="Browse notes"
          onClick={() => setActiveModule('notes')}
        />
        <QuickLink
          title="Track readiness"
          desc="See where you stand against each weighting."
          cta="View progress"
          onClick={() => setActiveModule('progress')}
        />
      </div>
    </div>
  )
}

function QuickLink({
  title,
  desc,
  cta,
  onClick,
}: {
  title: string
  desc: string
  cta: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col rounded-xl border border-navy-100 bg-white p-5 text-left shadow-card transition-all hover:border-navy-200 hover:shadow-card-lg"
    >
      <div className="text-sm font-semibold text-navy-900">{title}</div>
      <div className="mt-1 flex-1 text-xs text-navy-500">{desc}</div>
      <div className="mt-3 text-xs font-semibold text-navy-700 group-hover:text-accent">
        {cta} →
      </div>
    </button>
  )
}
