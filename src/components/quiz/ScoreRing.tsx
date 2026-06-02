interface ScoreRingProps {
  percent: number
  /** Diameter in px. */
  size?: number
}

/** Circular percentage gauge; colour reflects pass/excellent thresholds. */
export function ScoreRing({ percent, size = 96 }: ScoreRingProps) {
  const r = 34
  const c = 2 * Math.PI * r
  const offset = c - (Math.max(0, Math.min(100, percent)) / 100) * c
  const stroke = percent >= 80 ? '#16a34a' : percent >= 50 ? '#d4af37' : '#dc2626'
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 80 80" className="-rotate-90" style={{ width: size, height: size }}>
        <circle cx="40" cy="40" r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-navy-900">
        {percent}%
      </div>
    </div>
  )
}
