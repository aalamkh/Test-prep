import { useApp } from '../../context/AppContext'
import { NAV_ITEMS } from '../../data/navigation'

export function Sidebar() {
  const { activeModule, setActiveModule } = useApp()

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-navy-900 text-navy-100">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-accent/30">
          <span className="text-sm font-extrabold tracking-tight text-accent">FIA</span>
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-white">CBT Prep</div>
          <div className="text-[11px] text-navy-300">Federal Investigation Agency</div>
        </div>
      </div>

      <div className="mx-5 mb-2 border-t border-white/5" />

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const active = item.id === activeModule
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={[
                'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                active
                  ? 'bg-white/10 text-white'
                  : 'text-navy-200 hover:bg-white/5 hover:text-white',
              ].join(' ')}
              aria-current={active ? 'page' : undefined}
            >
              <span
                className={[
                  'h-5 w-5 shrink-0 transition-colors',
                  active ? 'text-accent' : 'text-navy-300 group-hover:text-navy-100',
                ].join(' ')}
              >
                {item.icon}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block text-[11px] text-navy-400">{item.hint}</span>
              </span>
              {active && <span className="h-6 w-1 rounded-full bg-accent" />}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 text-[11px] text-navy-400">
        <div className="rounded-lg bg-white/5 px-3 py-2.5">
          <div className="font-medium text-navy-200">Stay exam-ready</div>
          <div className="mt-0.5 text-navy-400">Practice a little every day.</div>
        </div>
      </div>
    </aside>
  )
}
