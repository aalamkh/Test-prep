import type { NoteBlock } from '../../data/english/types'
import { SmartText } from '../SmartText'

/** Renders a sub-module's note blocks. Tables are real HTML <table>s; every
 *  text node is wrapped in <SmartText> for tap-to-define. */
export function NoteRenderer({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'heading':
            return (
              <h4 key={i} className="pt-1 text-sm font-bold uppercase tracking-wide text-accent">
                <SmartText as="span">{block.text}</SmartText>
              </h4>
            )
          case 'para':
            return (
              <SmartText key={i} as="p" className="text-[15px] leading-7 text-navy-700">
                {block.text}
              </SmartText>
            )
          case 'list':
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" />
                    <SmartText as="span" className="text-[15px] leading-7 text-navy-700">
                      {item}
                    </SmartText>
                  </li>
                ))}
              </ul>
            )
          case 'table':
            return (
              <figure key={i} className="overflow-hidden rounded-xl border border-navy-100">
                {block.caption && (
                  <figcaption className="border-b border-navy-100 bg-navy-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-navy-500">
                    <SmartText as="span">{block.caption}</SmartText>
                  </figcaption>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-navy-50/60">
                        {block.headers.map((h, hi) => (
                          <th
                            key={hi}
                            className="border-b border-navy-100 px-4 py-2.5 font-semibold text-navy-800"
                          >
                            <SmartText as="span">{h}</SmartText>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, ri) => (
                        <tr key={ri} className="even:bg-navy-50/30">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`border-b border-navy-100 px-4 py-2.5 align-top ${
                                ci === 0 ? 'font-medium text-navy-800' : 'text-navy-600'
                              }`}
                            >
                              <SmartText as="span">{cell}</SmartText>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </figure>
            )
          case 'example':
            return (
              <div key={i} className="rounded-xl border-l-4 border-accent/50 bg-navy-50/50 p-4">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-navy-500">
                  <SmartText as="span">{block.label}</SmartText>
                </div>
                <SmartText as="p" className="text-sm leading-7 text-navy-700">
                  {block.text}
                </SmartText>
              </div>
            )
        }
      })}
    </div>
  )
}
