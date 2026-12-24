/** Shows text with every changed part (`to` of each change) highlighted. */
import type { WriteChange } from '../../api/types'

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function HighlightedText({ text, changes }: { text: string; changes: WriteChange[] }) {
  const targets = [...new Set(changes.map((c) => c.to).filter((t) => t.trim().length > 0))].sort((a, b) => b.length - a.length)
  if (targets.length === 0) return <>{text}</>
  const parts = text.split(new RegExp(`(${targets.map(escape).join('|')})`, 'g'))
  return (
    <>
      {parts.map((p, i) =>
        targets.includes(p) ? (
          <mark key={i} className="rounded bg-primary-soft px-0.5 font-bold text-primary-dark underline decoration-primary decoration-2 underline-offset-4">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}
