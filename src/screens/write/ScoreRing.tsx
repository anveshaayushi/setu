/** Animated score ring 0–10. */
import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'

export function ScoreRing({ score, max = 10, size = 120 }: { score: number; max?: number; size?: number }) {
  const shown = useCountUp(score, { duration: 1000, decimals: 0 })
  const r = 46
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, score / max))
  const color = pct >= 0.7 ? 'var(--color-primary)' : pct >= 0.4 ? 'var(--color-xp)' : 'var(--color-danger)'
  return (
    <div className="relative" style={{ width: size, height: size }} role="img" aria-label={`Score ${score} out of ${max}`}>
      <svg viewBox="0 0 110 110" width={size} height={size} className="-rotate-90">
        <circle cx={55} cy={55} r={r} fill="none" stroke="var(--color-line)" strokeWidth={12} />
        <motion.circle
          cx={55}
          cy={55}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-3xl font-extrabold">
        {shown}
        <span className="-mt-2 text-sm text-muted">/{max}</span>
      </span>
    </div>
  )
}
