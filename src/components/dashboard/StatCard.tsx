import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: ReactNode
  sub?: string
  icon?: ReactNode
}

export function StatCard({ label, value, sub, icon }: StatCardProps) {
  return (
    <div className="rounded-xl border border-navy-100 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div className="text-xs font-medium uppercase tracking-wide text-navy-400">
          {label}
        </div>
        {icon && <span className="h-5 w-5 text-navy-300">{icon}</span>}
      </div>
      <div className="mt-3 text-3xl font-bold tracking-tight text-navy-900">{value}</div>
      {sub && <div className="mt-1 text-xs text-navy-500">{sub}</div>}
    </div>
  )
}
