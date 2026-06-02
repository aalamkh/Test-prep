import { useMemo, useState } from 'react'
import type { EnglishGroup } from '../../data/english/types'
import {
  ENGLISH_GROUPS,
  ENGLISH_SUBMODULES,
  submodulesByGroup,
  TOTAL_ENGLISH_MCQS,
} from '../../data/english'
import { PageHeader } from '../ui/PageHeader'
import { NoteRenderer } from './NoteRenderer'
import { EnglishDrill } from './EnglishDrill'

export function EnglishMasteryModule() {
  const [group, setGroup] = useState<EnglishGroup>('grammar')
  const [subId, setSubId] = useState<string>(submodulesByGroup('grammar')[0].id)
  const [tab, setTab] = useState<'notes' | 'practice'>('notes')

  const subsInGroup = useMemo(() => submodulesByGroup(group), [group])
  const active = useMemo(
    () => ENGLISH_SUBMODULES.find((m) => m.id === subId) ?? subsInGroup[0],
    [subId, subsInGroup],
  )

  const selectGroup = (g: EnglishGroup) => {
    setGroup(g)
    setSubId(submodulesByGroup(g)[0].id)
    setTab('notes')
  }

  const selectSub = (id: string) => {
    setSubId(id)
    setTab('notes')
  }

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="English Mastery"
        title="English Mastery"
        subtitle={`A structured course covering every English sub-skill in FPSC/FIA papers — ${ENGLISH_SUBMODULES.length} topics and ${TOTAL_ENGLISH_MCQS} drillable questions. Tap any word to define it.`}
      />

      {/* Group tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {ENGLISH_GROUPS.map((g) => {
          const selected = g.id === group
          return (
            <button
              key={g.id}
              onClick={() => selectGroup(g.id)}
              className={[
                'rounded-lg border px-3.5 py-2 text-left transition-colors',
                selected
                  ? 'border-navy-800 bg-navy-800 text-white'
                  : 'border-navy-200 bg-white text-navy-700 hover:border-navy-300',
              ].join(' ')}
            >
              <span className="block text-sm font-semibold">{g.title}</span>
              <span className={`block text-[11px] ${selected ? 'text-navy-200' : 'text-navy-400'}`}>
                {g.hint}
              </span>
            </button>
          )
        })}
      </div>

      {/* Sub-module pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {subsInGroup.map((m) => {
          const selected = m.id === active.id
          return (
            <button
              key={m.id}
              onClick={() => selectSub(m.id)}
              className={[
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                selected
                  ? 'border-accent bg-accent/15 text-navy-900'
                  : 'border-navy-200 text-navy-600 hover:border-navy-300',
              ].join(' ')}
            >
              {m.title}
            </button>
          )
        })}
      </div>

      {/* Active sub-module */}
      <div className="mt-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-navy-900">{active.title}</h2>
        <p className="mt-0.5 text-sm text-navy-500">{active.blurb}</p>

        {/* Notes / Practice tabs */}
        <div className="mt-4 inline-flex rounded-lg border border-navy-200 p-0.5">
          <TabButton active={tab === 'notes'} onClick={() => setTab('notes')}>
            Learn
          </TabButton>
          <TabButton active={tab === 'practice'} onClick={() => setTab('practice')}>
            Practice ({active.mcqs.length})
          </TabButton>
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-5">
        {tab === 'notes' ? (
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
            <NoteRenderer blocks={active.notes} />
            <button
              onClick={() => setTab('practice')}
              className="mt-6 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Practice this topic →
            </button>
          </div>
        ) : (
          // key forces a fresh drill (state reset) whenever the sub-module changes.
          <EnglishDrill key={active.id} mcqs={active.mcqs} />
        )}
      </div>
    </div>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={[
        'rounded-md px-4 py-1.5 text-sm font-semibold transition-colors',
        active ? 'bg-navy-800 text-white' : 'text-navy-600 hover:text-navy-900',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
