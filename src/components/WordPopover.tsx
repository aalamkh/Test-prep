import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { lookupWord, type LookupResult } from '../services/dictionary'

interface WordPopoverProps {
  /** The word as displayed (may carry casing); lookup normalizes it. */
  word: string
  /** Bounding rect of the tapped word, in viewport coordinates. */
  anchor: DOMRect
  onClose: () => void
}

const POPOVER_WIDTH = 300
const GAP = 8 // space between word and popover
const MARGIN = 8 // min distance from viewport edge

export function WordPopover({ word, anchor, onClose }: WordPopoverProps) {
  const [result, setResult] = useState<LookupResult | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number; placement: 'top' | 'bottom' }>(
    () => initialPosition(anchor),
  )

  // Fetch (cached) definition on mount / when the word changes.
  useEffect(() => {
    let alive = true
    setResult(null)
    lookupWord(word).then((r) => {
      if (alive) setResult(r)
    })
    return () => {
      alive = false
    }
  }, [word])

  // After the popover renders we know its real height — flip above the word if
  // it would overflow the bottom of the viewport, and clamp horizontally.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const height = el.offsetHeight
    const spaceBelow = window.innerHeight - anchor.bottom
    const placement: 'top' | 'bottom' =
      spaceBelow < height + GAP + MARGIN && anchor.top > height + GAP + MARGIN
        ? 'top'
        : 'bottom'

    const top =
      placement === 'bottom' ? anchor.bottom + GAP : anchor.top - height - GAP

    let left = anchor.left + anchor.width / 2 - POPOVER_WIDTH / 2
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - POPOVER_WIDTH - MARGIN))

    setPos({ top, left, placement })
  }, [anchor, result])

  // Close on Escape. (Outside-tap close is handled by SmartText's listener.)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-label={`Definition of ${word}`}
      // data-attr lets SmartText's outside-click handler ignore taps inside.
      data-smarttext-popover=""
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        width: POPOVER_WIDTH,
        maxHeight: '60vh',
      }}
      className="z-50 overflow-y-auto rounded-xl border border-navy-200 bg-white shadow-card-lg scrollbar-slim"
    >
      <PopoverBody word={word} result={result} />
    </div>,
    document.body,
  )
}

function initialPosition(anchor: DOMRect) {
  // Render once below the word; useLayoutEffect corrects after measuring.
  let left = anchor.left + anchor.width / 2 - POPOVER_WIDTH / 2
  left = Math.max(MARGIN, Math.min(left, window.innerWidth - POPOVER_WIDTH - MARGIN))
  return { top: anchor.bottom + GAP, left, placement: 'bottom' as const }
}

function PopoverBody({ word, result }: { word: string; result: LookupResult | null }) {
  return (
    <div className="p-4">
      {/* Header: the word + phonetic */}
      <div className="flex items-baseline justify-between gap-2 border-b border-navy-100 pb-2">
        <span className="text-base font-semibold capitalize text-navy-900">
          {result && result.status === 'found' ? result.word : word}
        </span>
        {result?.status === 'found' && result.phonetic && (
          <span className="text-xs text-navy-400">{result.phonetic}</span>
        )}
      </div>

      <div className="mt-3">
        {result === null && <LoadingState />}
        {result?.status === 'found' && <FoundState senses={result.senses} />}
        {result?.status === 'not-found' && <NotFoundState />}
        {result?.status === 'error' && <ErrorState message={result.message} />}
      </div>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="space-y-2" aria-live="polite" aria-busy="true">
      <div className="h-2.5 w-16 animate-pulse rounded bg-navy-100" />
      <div className="h-3 w-full animate-pulse rounded bg-navy-100" />
      <div className="h-3 w-4/5 animate-pulse rounded bg-navy-100" />
      <div className="sr-only">Loading definition…</div>
    </div>
  )
}

function FoundState({ senses }: { senses: import('../services/dictionary').WordSense[] }) {
  return (
    <ul className="space-y-3">
      {senses.map((sense, i) => (
        <li key={i}>
          <span className="mb-0.5 inline-block rounded bg-navy-100 px-1.5 py-0.5 text-[11px] font-medium italic text-navy-600">
            {sense.partOfSpeech}
          </span>
          <p className="text-sm leading-snug text-navy-800">{sense.definition}</p>
          {sense.example && (
            <p className="mt-1 border-l-2 border-accent/50 pl-2 text-xs italic text-navy-500">
              “{sense.example}”
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

function NotFoundState() {
  return (
    <div className="text-sm text-navy-500">
      <p className="font-medium text-navy-700">No definition found</p>
      <p className="mt-1 text-xs">
        This word may be a proper noun, an inflected form, or not in the dictionary.
      </p>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="text-sm text-navy-500">
      <p className="font-medium text-red-600">Couldn’t load definition</p>
      <p className="mt-1 text-xs">{message}. Tap the word again to retry.</p>
    </div>
  )
}
