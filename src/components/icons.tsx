// Lightweight inline icon set (stroke-based, 20×20 viewBox) so we avoid an icon
// dependency. Each accepts no props and inherits `currentColor` + sizing from a
// parent `className`-controlled wrapper.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 20 20',
  width: '100%',
  height: '100%',
}

export function DashboardIcon() {
  return (
    <svg {...base}>
      <rect x="2.5" y="2.5" width="6" height="6" rx="1.2" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1.2" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1.2" />
      <rect x="11.5" y="11.5" width="6" height="6" rx="1.2" />
    </svg>
  )
}

export function QuizIcon() {
  return (
    <svg {...base}>
      <path d="M7.2 7.5a2.3 2.3 0 1 1 3.4 2c-.8.5-1.1 1-1.1 1.8" />
      <circle cx="9.5" cy="14.3" r="0.4" fill="currentColor" stroke="none" />
      <rect x="2.5" y="2.5" width="15" height="15" rx="2.5" />
    </svg>
  )
}

export function MockTestIcon() {
  return (
    <svg {...base}>
      <path d="M5.5 2.5h6l3 3v12a0 0 0 0 1 0 0h-9a0 0 0 0 1 0 0z" />
      <path d="M11 2.5v3.5h3" />
      <path d="M6.5 10.5h7M6.5 13.5h5" />
    </svg>
  )
}

export function NotesIcon() {
  return (
    <svg {...base}>
      <path d="M4.5 2.5h11v15l-2.5-1.6-2.5 1.6-2.5-1.6L5.5 19" transform="translate(0 -1.5)" />
      <path d="M7.5 6.5h5M7.5 9.5h5M7.5 12.5h3" />
    </svg>
  )
}

export function JournalIcon() {
  return (
    <svg {...base}>
      <path d="M5 3.5h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5z" />
      <path d="M5 3.5v15" />
      <path d="M8 7.5h4M8 10.5h4" />
    </svg>
  )
}

export function ProgressIcon() {
  return (
    <svg {...base}>
      <path d="M3 16.5V9M8 16.5V5M13 16.5v-4.5M3 16.5h14" />
    </svg>
  )
}

export function PastPapersIcon() {
  return (
    <svg {...base}>
      <path d="M6 2.5h6l3.5 3.5V17a0 0 0 0 1 0 0H6a0 0 0 0 1 0 0z" transform="translate(-1 0)" />
      <path d="M10.5 2.5V6H14" transform="translate(-1 0)" />
      <path d="M14.5 5.5h3v12h-9" />
    </svg>
  )
}

export function DeepDiveIcon() {
  return (
    <svg {...base}>
      <path d="M10 2.5l6.5 3.5v8L10 17.5 3.5 14V6z" />
      <path d="M10 2.5v15M3.5 6l6.5 3.5L16.5 6" />
    </svg>
  )
}

export function AffairsIcon() {
  return (
    <svg {...base}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M2.5 10h15M10 2.5c2 2.2 3 5 3 7.5s-1 5.3-3 7.5c-2-2.2-3-5-3-7.5s1-5.3 3-7.5z" />
    </svg>
  )
}

export function EnglishIcon() {
  return (
    <svg {...base}>
      <path d="M4 15.5l3.5-9 3.5 9M5 12.5h5" />
      <path d="M13 15.5V8.5h2.2a2 2 0 0 1 0 4H13m0 0h2.4a2 2 0 0 1 0 4H13" transform="translate(0 -0.5)" />
    </svg>
  )
}
