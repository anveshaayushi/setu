/** Image with a draggable crop rectangle (drag inside to move, drag corners to resize). */
import { useRef } from 'react'
import type { PointerEvent as RPointerEvent, RefObject } from 'react'
import type { CropRect } from '../../lib/image'

type Handle = 'move' | 'tl' | 'tr' | 'bl' | 'br'
const MIN = 0.12
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

interface Props {
  src: string
  rect: CropRect
  onChange: (r: CropRect) => void
  imgRef: RefObject<HTMLImageElement | null>
}

export function CropBox({ src, rect, onChange, imgRef }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ handle: Handle; x: number; y: number; start: CropRect } | null>(null)

  const down = (handle: Handle) => (e: RPointerEvent) => {
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    drag.current = { handle, x: e.clientX, y: e.clientY, start: rect }
  }

  const move = (e: RPointerEvent) => {
    const d = drag.current
    const el = box.current
    if (!d || !el) return
    const b = el.getBoundingClientRect()
    const dx = (e.clientX - d.x) / b.width
    const dy = (e.clientY - d.y) / b.height
    const s = d.start
    let { x, y, w, h } = s
    if (d.handle === 'move') {
      x = clamp(s.x + dx, 0, 1 - s.w)
      y = clamp(s.y + dy, 0, 1 - s.h)
    } else {
      const right = s.x + s.w
      const bottom = s.y + s.h
      if (d.handle.includes('l')) x = clamp(s.x + dx, 0, right - MIN)
      if (d.handle.includes('t')) y = clamp(s.y + dy, 0, bottom - MIN)
      const r2 = d.handle.includes('r') ? clamp(right + dx, x + MIN, 1) : right
      const b2 = d.handle.includes('b') ? clamp(bottom + dy, y + MIN, 1) : bottom
      w = r2 - x
      h = b2 - y
    }
    onChange({ x, y, w, h })
  }

  const up = () => {
    drag.current = null
  }

  const pct = (n: number) => `${n * 100}%`
  const corner = 'absolute size-8 rounded-full border-4 border-white bg-primary shadow touch-none'

  return (
    <div ref={box} className="relative w-full touch-none select-none overflow-hidden rounded-chunky bg-ink" onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <img ref={imgRef} src={src} alt="Your photo" className="block w-full" draggable={false} />
      {/* dark outside the crop */}
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 0 9999px rgba(0,0,0,0.45)', clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 ${pct(rect.y)}, ${pct(rect.x)} ${pct(rect.y)}, ${pct(rect.x)} ${pct(rect.y + rect.h)}, ${pct(rect.x + rect.w)} ${pct(rect.y + rect.h)}, ${pct(rect.x + rect.w)} ${pct(rect.y)}, 0 ${pct(rect.y)})` }} />
      <div
        onPointerDown={down('move')}
        aria-label="Crop area"
        className="absolute cursor-move touch-none border-[3px] border-white"
        style={{ left: pct(rect.x), top: pct(rect.y), width: pct(rect.w), height: pct(rect.h) }}
      >
        <span onPointerDown={down('tl')} className={`${corner} -left-4 -top-4`} />
        <span onPointerDown={down('tr')} className={`${corner} -right-4 -top-4`} />
        <span onPointerDown={down('bl')} className={`${corner} -bottom-4 -left-4`} />
        <span onPointerDown={down('br')} className={`${corner} -bottom-4 -right-4`} />
      </div>
    </div>
  )
}
