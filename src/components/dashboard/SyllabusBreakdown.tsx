import { SYLLABUS, TOTAL_WEIGHT } from '../../data/syllabus'

// Visual, weighted breakdown of the exam syllabus:
//   1. A single stacked bar showing each section's share of the whole exam.
//   2. A grid of section cards, each listing its subsections with mini weight bars.

export function SyllabusBreakdown() {
  return (
    <section className="rounded-2xl border border-navy-100 bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4">
        <div>
          <h2 className="text-base font-semibold text-navy-900">Exam Syllabus</h2>
          <p className="text-xs text-navy-500">
            Weighted breakdown · {TOTAL_WEIGHT}% total across {SYLLABUS.length} sections
          </p>
        </div>
      </div>

      {/* 1. Stacked weight bar */}
      <div className="px-6 pt-6">
        <div className="flex h-4 w-full overflow-hidden rounded-full ring-1 ring-navy-100">
          {SYLLABUS.map((section) => (
            <div
              key={section.id}
              className="h-full transition-all"
              style={{ width: `${section.weight}%`, backgroundColor: section.color }}
              title={`${section.name} — ${section.weight}%`}
            />
          ))}
        </div>
        {/* Legend */}
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {SYLLABUS.map((section) => (
            <div key={section.id} className="flex items-center gap-2 text-xs">
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: section.color }}
              />
              <span className="font-medium text-navy-700">{section.name}</span>
              <span className="text-navy-400">{section.weight}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Section detail cards */}
      <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
        {SYLLABUS.map((section) => (
          <div
            key={section.id}
            className="rounded-xl border border-navy-100 bg-navy-50/40 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: section.color }}
                />
                <h3 className="text-sm font-semibold text-navy-900">{section.name}</h3>
              </div>
              <span
                className="rounded-md px-2 py-0.5 text-xs font-bold text-white"
                style={{ backgroundColor: section.color }}
              >
                {section.weight}%
              </span>
            </div>

            <ul className="space-y-2.5">
              {section.subsections.map((sub) => (
                <li key={sub.id}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-navy-600">{sub.name}</span>
                    <span className="font-medium text-navy-500">{sub.weight}%</span>
                  </div>
                  {/* Mini bar: scaled within the section so the largest topic fills the track */}
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(sub.weight / section.weight) * 100}%`,
                        backgroundColor: section.color,
                        opacity: 0.85,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
