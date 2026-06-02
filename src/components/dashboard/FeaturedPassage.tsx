import { SmartText } from '../SmartText'
import { FEATURED_PASSAGE } from '../../data/passages'

/**
 * Showcases the tap-to-define feature on the landing screen. Every word in the
 * passage is tappable; tapping opens a definition popover.
 */
export function FeaturedPassage() {
  return (
    <section className="rounded-2xl border border-navy-100 bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4">
        <div>
          <h2 className="text-base font-semibold text-navy-900">Featured Passage</h2>
          <p className="text-xs text-navy-500">{FEATURED_PASSAGE.title}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Tap any word to define
        </span>
      </div>

      <div className="px-6 py-5">
        <SmartText
          as="p"
          preserveWhitespace
          className="text-[15px] leading-7 text-navy-800"
        >
          {FEATURED_PASSAGE.body}
        </SmartText>
      </div>
    </section>
  )
}
