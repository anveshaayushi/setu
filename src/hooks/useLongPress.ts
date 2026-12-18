/**
 * Tap vs long-press on the same element.
 * @example
 *   const handlers = useLongPress({ onTap: easier, onLongPress: speak })
 *   <p {...handlers}>…</p>
 */
import { useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'

interface Options {
  onTap?: () => void
  onLongPress?: () => void
  /** ms before it counts as a long press */
  delay?: number
}

export function useLongPress({ onTap, onLongPress, delay = 450 }: Options) {
  const timer = useRef<number | null>(null)
  const fired = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)

  const clear = () => {
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = null
  }

  return {
    onPointerDown: (e: PointerEvent) => {
      fired.current = false
      start.current = { x: e.clientX, y: e.clientY }
      clear()
      timer.current = window.setTimeout(() => {
        fired.current = true
        onLongPress?.()
      }, delay)
    },
    onPointerMove: (e: PointerEvent) => {
      if (!start.current) return
      if (Math.abs(e.clientX - start.current.x) > 10 || Math.abs(e.clientY - start.current.y) > 10) {
        clear()
        start.current = null
      }
    },
    onPointerUp: () => {
      const wasActive = start.current !== null
      clear()
      if (wasActive && !fired.current) onTap?.()
      start.current = null
    },
    onPointerLeave: () => {
      clear()
      start.current = null
    },
    onPointerCancel: () => {
      clear()
      start.current = null
    },
    onContextMenu: (e: MouseEvent) => e.preventDefault(),
  }
}
