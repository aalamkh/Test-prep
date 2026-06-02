import {
  Children,
  useCallback,
  useEffect,
  useState,
  type ElementType,
  type ReactNode,
} from 'react'
import { WordPopover } from './WordPopover'

// Matches a "word": a run of letters, optionally joined by apostrophes/hyphens
// (so don't, co-operate, O’Brien stay intact). Everything the regex does NOT
// match — spaces, punctuation, digits — is rendered verbatim, so punctuation is
// preserved visually while only the letters are looked up.
const WORD_RE = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g

interface ActiveWord {
  key: string
  word: string
  anchor: DOMRect
}

interface SmartTextProps {
  /** The passage to make tappable. Plain string (or string fragments). */
  children: ReactNode
  /** Element/tag to render as. Default 'span' (inline). Use 'p'/'div' for blocks. */
  as?: ElementType
  className?: string
  /** Preserve newlines/whitespace exactly (for formatted passages). */
  preserveWhitespace?: boolean
}

/**
 * Wraps a passage of text so every word becomes individually tappable. Tapping
 * a word opens a popover (anchored to that word) with its definition, part of
 * speech and a sample sentence. Works with mouse click and touch tap alike.
 */
export function SmartText({
  children,
  as,
  className,
  preserveWhitespace,
}: SmartTextProps) {
  const Tag: ElementType = as ?? 'span'
  const [active, setActive] = useState<ActiveWord | null>(null)

  const close = useCallback(() => setActive(null), [])

  // Close when tapping anywhere that isn't a word or the popover, and when the
  // page scrolls or resizes (the anchor rect would otherwise go stale).
  useEffect(() => {
    if (!active) return

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-smarttext-word]') || target?.closest('[data-smarttext-popover]')) {
        return
      }
      close()
    }
    const onScrollOrResize = () => close()

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    window.addEventListener('scroll', onScrollOrResize, true)
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      window.removeEventListener('scroll', onScrollOrResize, true)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [active, close])

  const text = childrenToString(children)
  const tokens = tokenize(text)

  const onWordClick = (key: string, word: string, e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation()
    // Tapping the already-open word closes it (toggle).
    if (active?.key === key) {
      close()
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    setActive({ key, word, anchor: rect })
  }

  return (
    <Tag className={className} style={preserveWhitespace ? { whiteSpace: 'pre-wrap' } : undefined}>
      {tokens.map((tok, i) => {
        if (tok.type === 'text') {
          return <span key={i}>{tok.value}</span>
        }
        const key = String(i)
        const isActive = active?.key === key
        return (
          <span
            key={i}
            data-smarttext-word=""
            role="button"
            tabIndex={0}
            onClick={(e) => onWordClick(key, tok.value, e)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onWordClick(key, tok.value, e as unknown as React.MouseEvent<HTMLElement>)
              }
            }}
            className={[
              'cursor-pointer rounded-sm transition-colors',
              'hover:bg-accent/15 hover:text-navy-900',
              'focus:outline-none focus-visible:bg-accent/20 focus-visible:ring-1 focus-visible:ring-accent',
              isActive ? 'bg-accent/20 text-navy-900' : '',
            ].join(' ')}
          >
            {tok.value}
          </span>
        )
      })}

      {active && <WordPopover word={active.word} anchor={active.anchor} onClose={close} />}
    </Tag>
  )
}

type Token = { type: 'word' | 'text'; value: string }

/** Split text into alternating word / non-word tokens, preserving everything. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0
  for (const match of text.matchAll(WORD_RE)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, start) })
    }
    tokens.push({ type: 'word', value: match[0] })
    lastIndex = start + match[0].length
  }
  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) })
  }
  return tokens
}

/** Flatten simple string children (and string arrays) into one string. */
function childrenToString(children: ReactNode): string {
  return Children.toArray(children)
    .map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : ''))
    .join('')
}
