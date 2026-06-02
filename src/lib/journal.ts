import type { JournalEntry } from '../types'
import { SYLLABUS } from '../data/syllabus'

// ───────────────────────────────────────────────────────────────────────────
// Pure helpers for journal date maths and summary statistics.
// ───────────────────────────────────────────────────────────────────────────

/** Format a Date as a local YYYY-MM-DD key (avoids UTC off-by-one). */
export function dayKey(d: Date): string {
  const y = d.getFullYear()
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** Today's local date key. */
export function todayKey(): string {
  return dayKey(new Date())
}

/** Parse a YYYY-MM-DD key into a local Date at midnight. */
function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function shiftDay(key: string, delta: number): string {
  const d = fromKey(key)
  d.setDate(d.getDate() + delta)
  return dayKey(d)
}

/**
 * Current study streak: consecutive days with at least one entry, ending today
 * (or yesterday, so a streak stays "alive" until a full day is missed).
 */
export function computeStreak(entries: JournalEntry[]): number {
  const days = new Set(entries.map((e) => e.date))
  if (days.size === 0) return 0

  const today = todayKey()
  let cursor = today
  if (!days.has(cursor)) {
    cursor = shiftDay(today, -1)
    if (!days.has(cursor)) return 0
  }

  let streak = 0
  while (days.has(cursor)) {
    streak++
    cursor = shiftDay(cursor, -1)
  }
  return streak
}

export interface JournalStats {
  streak: number
  totalMinutes: number
  totalHours: number
  /** Calendar days that have at least one entry. */
  daysLogged: number
  /** Section study frequency (number of entries that rated each section). */
  sectionFrequency: { id: string; name: string; color: string; count: number }[]
  most: { name: string; count: number } | null
  least: { name: string; count: number } | null
}

export function computeStats(entries: JournalEntry[]): JournalStats {
  const totalMinutes = entries.reduce((n, e) => n + (e.minutes || 0), 0)

  const counts = new Map<string, number>()
  for (const e of entries) {
    for (const sectionId of Object.keys(e.confidence)) {
      counts.set(sectionId, (counts.get(sectionId) ?? 0) + 1)
    }
  }

  const sectionFrequency = SYLLABUS.map((s) => ({
    id: s.id,
    name: s.name,
    color: s.color,
    count: counts.get(s.id) ?? 0,
  }))

  // Most/least only meaningful once something has been studied.
  const studied = sectionFrequency.filter((s) => s.count > 0)
  const most = studied.length
    ? studied.reduce((a, b) => (b.count > a.count ? b : a))
    : null
  const least = studied.length
    ? // Least-studied among ALL sections (a never-studied section is the weakest).
      sectionFrequency.reduce((a, b) => (b.count < a.count ? b : a))
    : null

  return {
    streak: computeStreak(entries),
    totalMinutes,
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
    daysLogged: new Set(entries.map((e) => e.date)).size,
    sectionFrequency,
    most: most ? { name: most.name, count: most.count } : null,
    least: least ? { name: least.name, count: least.count } : null,
  }
}

/** Human-friendly date label, e.g. "Mon, 1 Jun 2026". */
export function formatEntryDate(key: string): string {
  const d = fromKey(key)
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** "2h 30m" style label from minutes. */
export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h && m) return `${h}h ${m}m`
  if (h) return `${h}h`
  return `${m}m`
}
