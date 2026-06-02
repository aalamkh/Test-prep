import { useMemo } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { computeAnalytics, type SubtopicMastery } from '../../lib/analytics'
import { formatTime } from '../../lib/quiz'
import { formatEntryDate } from '../../lib/journal'
import { PageHeader } from '../ui/PageHeader'
import { ScoreRing } from '../quiz/ScoreRing'

export function ProgressModule() {
  const { attempts, journalEntries, reviewedNotes, setActiveModule } = useApp()
  const a = useMemo(
    () => computeAnalytics(attempts, journalEntries, reviewedNotes),
    [attempts, journalEntries, reviewedNotes],
  )

  if (!a.hasData) {
    return (
      <div className="mx-auto max-w-5xl px-8 py-8">
        <PageHeader
          eyebrow="Progress"
          title="Progress & Readiness"
          subtitle="Track your exam readiness across every section as you practise."
        />
        <div className="mt-6 rounded-2xl border border-dashed border-navy-200 bg-white p-10 text-center shadow-card">
          <p className="text-sm font-medium text-navy-700">No data yet</p>
          <p className="mt-1 text-sm text-navy-500">
            Take a quiz or a mock test, and your readiness analytics will appear here.
          </p>
          <button
            onClick={() => setActiveModule('quizzes')}
            className="mt-4 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            Start practising
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <PageHeader
        eyebrow="Progress"
        title="Progress & Readiness"
        subtitle="A unified view of your performance across quizzes, mock tests and study habits."
      />

      {/* Readiness + key stats */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card lg:col-span-2">
          <div className="flex flex-wrap items-center gap-6">
            <ScoreRing percent={a.readiness.score} size={112} />
            <div className="flex-1">
              <div className="text-sm font-bold uppercase tracking-wide text-accent">
                Readiness score
              </div>
              <p className="mt-1 max-w-md text-sm text-navy-500">
                A weighted blend of your section accuracy (70%), notes reviewed (15%) and study
                consistency (15%).
              </p>
              <div className="mt-3 space-y-2">
                <ComponentBar label="Accuracy (weighted)" value={a.readiness.accuracyComponent} />
                <ComponentBar label="Notes reviewed" value={a.readiness.coverageComponent} />
                <ComponentBar label="Study consistency" value={a.readiness.consistencyComponent} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          <StatTile label="Study streak" value={`${a.streak}`} unit={a.streak === 1 ? 'day' : 'days'} />
          <StatTile label="Attempts" value={`${a.attemptsCount}`} unit="quizzes & mocks" />
        </div>
      </div>

      {/* Per-section mastery */}
      <Card title="Section mastery" subtitle="Accuracy across all attempts, by section.">
        <ResponsiveContainer width="100%" height={Math.max(180, a.sectionMastery.length * 46)}>
          <BarChart
            data={a.sectionMastery}
            layout="vertical"
            margin={{ left: 8, right: 24, top: 4, bottom: 4 }}
          >
            <CartesianGrid horizontal={false} stroke="#eef2f7" />
            <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={12} stroke="#94a3b8" />
            <YAxis
              type="category"
              dataKey="name"
              width={120}
              fontSize={12}
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: '#f1f5f9' }}
              formatter={(v: number, _n, p: { payload?: { correct: number; total: number } }) =>
                [`${v}%  (${p?.payload?.correct ?? 0}/${p?.payload?.total ?? 0})`, 'Accuracy']
              }
            />
            <Bar dataKey="percent" radius={[0, 4, 4, 0]} barSize={20}>
              {a.sectionMastery.map((s) => (
                <Cell key={s.id} fill={s.total > 0 ? s.color : '#e2e8f0'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Accuracy trend */}
      <Card title="Accuracy trend" subtitle="Score on each attempt over time (oldest to newest).">
        {a.trend.length < 2 ? (
          <p className="py-8 text-center text-sm text-navy-500">
            Complete at least two attempts to see a trend.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={a.trend} margin={{ left: -16, right: 16, top: 8, bottom: 4 }}>
              <CartesianGrid stroke="#eef2f7" />
              <XAxis dataKey="label" fontSize={12} stroke="#94a3b8" />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={12} stroke="#94a3b8" />
              <Tooltip
                formatter={(v: number) => [`${v}%`, 'Score']}
                labelFormatter={(l) => `Attempt ${l}`}
              />
              <Line
                type="monotone"
                dataKey="percent"
                stroke="#1d2d4d"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#d4af37' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </Card>

      {/* Weakest subtopics */}
      <Card
        title="Study these next"
        subtitle="Your lowest-accuracy subtopics — prioritise them to lift your readiness fastest."
      >
        {a.weakest.length === 0 ? (
          <p className="py-6 text-center text-sm text-navy-500">
            Practise some questions to surface your weak areas.
          </p>
        ) : (
          <div className="space-y-2.5">
            {a.weakest.map((s) => (
              <WeakRow key={s.id} s={s} onPractice={() => setActiveModule('quizzes')} onNotes={() => setActiveModule('notes')} />
            ))}
          </div>
        )}
      </Card>

      {/* Mock history */}
      <Card title="Mock test history" subtitle="Every full-length attempt, newest first.">
        {a.mockHistory.length === 0 ? (
          <p className="py-6 text-center text-sm text-navy-500">
            No mock tests yet.{' '}
            <button
              onClick={() => setActiveModule('mock-tests')}
              className="font-semibold text-navy-700 underline-offset-2 hover:underline"
            >
              Take one →
            </button>
          </p>
        ) : (
          <div className="overflow-hidden rounded-lg border border-navy-100">
            <table className="w-full text-sm">
              <thead className="bg-navy-50 text-left text-xs uppercase tracking-wide text-navy-400">
                <tr>
                  <th className="px-4 py-2 font-medium">Date</th>
                  <th className="px-4 py-2 font-medium">Score</th>
                  <th className="px-4 py-2 font-medium">Correct</th>
                  <th className="px-4 py-2 font-medium">Time</th>
                  <th className="px-4 py-2 font-medium">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {a.mockHistory.map((m) => {
                  const passed = m.percent >= 50
                  return (
                    <tr key={m.id}>
                      <td className="px-4 py-2.5 text-navy-700">{formatEntryDate(dateKey(m.timestamp))}</td>
                      <td className="px-4 py-2.5 font-semibold text-navy-900">{m.percent}%</td>
                      <td className="px-4 py-2.5 text-navy-600">
                        {m.correct}/{m.total}
                      </td>
                      <td className="px-4 py-2.5 text-navy-600">
                        {m.durationSeconds != null ? formatTime(m.durationSeconds) : '—'}
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={[
                            'rounded px-2 py-0.5 text-xs font-semibold',
                            passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700',
                          ].join(' ')}
                        >
                          {passed ? 'Pass' : 'Fail'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

// Local YYYY-MM-DD from an epoch ms (for reusing the journal date formatter).
function dateKey(ts: number): string {
  const d = new Date(ts)
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function Card({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
      <h2 className="text-base font-semibold text-navy-900">{title}</h2>
      {subtitle && <p className="mb-4 mt-0.5 text-xs text-navy-500">{subtitle}</p>}
      {children}
    </section>
  )
}

function StatTile({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
      <div className="text-xs font-medium uppercase tracking-wide text-navy-400">{label}</div>
      <div className="mt-1 text-3xl font-bold text-navy-900">{value}</div>
      <div className="text-xs text-navy-500">{unit}</div>
    </div>
  )
}

function ComponentBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-0.5 flex justify-between text-xs">
        <span className="text-navy-600">{label}</span>
        <span className="font-medium text-navy-500">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
        <div className="h-full rounded-full bg-navy-700" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function WeakRow({
  s,
  onPractice,
  onNotes,
}: {
  s: SubtopicMastery
  onPractice: () => void
  onNotes: () => void
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-3 rounded-xl border border-navy-100 p-3"
      style={{ borderLeftWidth: 4, borderLeftColor: s.color }}
    >
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-navy-900">{s.name}</div>
        <div className="text-xs text-navy-400">{s.sectionName}</div>
      </div>
      <div className="text-right">
        <div className="text-lg font-bold" style={{ color: s.color }}>
          {s.percent}%
        </div>
        <div className="text-[11px] text-navy-400">
          {s.correct}/{s.total} correct
        </div>
      </div>
      <div className="flex gap-1.5">
        <button
          onClick={onPractice}
          className="rounded-md bg-navy-800 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
        >
          Practice
        </button>
        <button
          onClick={onNotes}
          className="rounded-md border border-navy-200 px-2.5 py-1.5 text-xs font-semibold text-navy-600 transition-colors hover:bg-navy-50"
        >
          Notes
        </button>
      </div>
    </div>
  )
}
