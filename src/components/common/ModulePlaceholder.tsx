import { PageHeader } from '../ui/PageHeader'

interface ModulePlaceholderProps {
  eyebrow: string
  title: string
  subtitle: string
  /** What this module will do once built (shown as a "coming next" checklist). */
  upcoming: string[]
}

/**
 * Temporary shell for modules that will be built in later steps. Keeps the
 * navigation fully functional and communicates intent without faking data.
 */
export function ModulePlaceholder({
  eyebrow,
  title,
  subtitle,
  upcoming,
}: ModulePlaceholderProps) {
  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <PageHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className="mt-6 rounded-2xl border border-dashed border-navy-200 bg-white p-8 shadow-card">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          Coming next
        </div>
        <p className="mt-4 text-sm text-navy-600">This module will include:</p>
        <ul className="mt-3 space-y-2">
          {upcoming.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
