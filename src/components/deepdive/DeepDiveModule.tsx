import { useMemo, useState } from 'react'
import type { DeepGroup } from '../../data/deepdive'
import {
  DEEP_GROUPS,
  DEEP_SUBMODULES,
  deepSubmodulesByGroup,
  TOTAL_DEEP_MCQS,
} from '../../data/deepdive'
import { PageHeader } from '../ui/PageHeader'
import { NoteRenderer } from '../english/NoteRenderer'
import { EnglishDrill } from '../english/EnglishDrill'

export function DeepDiveModule() {
  const [group, setGroup] = useState<DeepGroup>('fia-act')
  const [subId, setSubId] = useState<string>(deepSubmodulesByGroup('fia-act')[0].id)
  const [tab, setTab] = useState<'notes' | 'practice'>('notes')

  const subsInGroup = useMemo(() => deepSubmodulesByGroup(group), [group])
  const active = useMemo(
    () => DEEP_SUBMODULES.find((m) => m.id === subId) ?? subsInGroup[0],
    [subId, subsInGroup],
  )

  const selectGroup = (g: DeepGroup) => {
    setGroup(g)
    setSubId(deepSubmodulesByGroup(g)[0].id)
    setTab('notes')
  }

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <PageHeader
        eyebrow="FIA-Specific & GK Deep Dive"
        title="FIA-Specific & GK Deep Dive"
        subtitle={`The topics that set AD/Sub-Inspector papers apart — the FIA Act, Pakistan GK, everyday science and modern computing — across ${DEEP_SUBMODULES.length} topics and ${TOTAL_DEEP_MCQS} drillable questions.`}
      />

      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
        <span>⚠️</span>
        <p>Items marked <span className="font-semibold">⚠️ VERIFY</span> (e.g. the exact scheduled-offence list and the 2025 NCCIA hand-over) should be confirmed against a current source.</p>
      </div>

      {/* Group tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {DEEP_GROUPS.map((g) => {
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

      {/* Sub-module pills (only shown when the group has more than one) */}
      {subsInGroup.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {subsInGroup.map((m) => {
            const selected = m.id === active.id
            return (
              <button
                key={m.id}
                onClick={() => {
                  setSubId(m.id)
                  setTab('notes')
                }}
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
      )}

      {/* Active sub-module header + tabs */}
      <div className="mt-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-navy-900">{active.title}</h2>
        <p className="mt-0.5 text-sm text-navy-500">{active.blurb}</p>
        <div className="mt-4 inline-flex rounded-lg border border-navy-200 p-0.5">
          <button
            onClick={() => setTab('notes')}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold transition-colors ${
              tab === 'notes' ? 'bg-navy-800 text-white' : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Learn
          </button>
          <button
            onClick={() => setTab('practice')}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold transition-colors ${
              tab === 'practice' ? 'bg-navy-800 text-white' : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Practice ({active.mcqs.length})
          </button>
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
          <EnglishDrill key={active.id} mcqs={active.mcqs} />
        )}
      </div>
    </div>
  )
}
