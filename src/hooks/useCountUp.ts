/**
 * Animate a number counting up (or down) to `target`. Re-animates whenever target changes.
 * Jumps straight to the value if the phone has "reduce motion" on.
 *
 * Options: from (start value on first render, default 0), duration ms (default 900),
 *          delay ms (default 0), decimals (default 0).
 *
 * @example
 *   const shown = useCountUp(xpEarned)                 // 0 → 30
 *   const pct = useCountUp(62, { duration: 1200 })     // 0 → 62
 *   <span>{shown} XP</span>
 */
import { useEffect, useRef, useState } from 'react'

interface Options {
  from?: number
  duration?: number
  delay?: number
  decimals?: number
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export function useCountUp(target: number, { from = 0, duration = 900, delay = 0, decimals = 0 }: Options = {}): number {
  const [value, setValue] = useState(from)
  const current = useRef(from)

  useEffect(() => {
    const factor = 10 ** decimals
    const round = (n: number) => Math.round(n * factor) / factor
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || duration <= 0) {
      current.current = target
      setValue(round(target))
      return
    }
    const start = current.current
    let raf = 0
    let t0 = 0
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!t0) t0 = now
        const p = Math.min(1, (now - t0) / duration)
        const v = start + (target - start) * easeOutCubic(p)
        current.current = v
        setValue(round(v))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [target, duration, delay, decimals])

  return value
}
