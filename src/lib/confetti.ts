/**
 * Confetti helpers in SETU colours. All respect the phone's "reduce motion" setting.
 *
 * @example
 *   import { celebrate, celebrateBig, confettiFrom } from '../../lib/confetti'
 *   celebrate()                         // quick burst (correct answer streak, small wins)
 *   celebrateBig()                      // 1.5 s side cannons (lesson complete)
 *   confettiFrom(buttonRef.current)     // small burst from an element (e.g. a badge)
 */
import confetti from 'canvas-confetti'

const COLORS = ['#1a9e6e', '#f5b800', '#2b7de9', '#f28c28', '#8e5cf7']
const base = { colors: COLORS, disableForReducedMotion: true, zIndex: 60 }

/** Quick two-wave burst from the lower middle of the screen. */
export function celebrate() {
  void confetti({ ...base, particleCount: 90, spread: 75, origin: { y: 0.65 } })
  setTimeout(() => void confetti({ ...base, particleCount: 50, spread: 110, origin: { y: 0.55 } }), 180)
}

/** Big celebration: confetti cannons from both sides for `durationMs`. */
export function celebrateBig(durationMs = 1500) {
  const end = Date.now() + durationMs
  const frame = () => {
    void confetti({ ...base, particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: 0.7 } })
    void confetti({ ...base, particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: 0.7 } })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}

/** Small burst from the centre of an element. Does nothing if el is null. */
export function confettiFrom(el: Element | null, particleCount = 40) {
  if (!el) return
  const r = el.getBoundingClientRect()
  void confetti({
    ...base,
    particleCount,
    spread: 70,
    startVelocity: 28,
    origin: { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight },
  })
}

/** Remove all confetti immediately (e.g. when leaving a screen). */
export function stopConfetti() {
  confetti.reset()
}
