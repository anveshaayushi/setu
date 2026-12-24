/** Lazy Lottie (light build) player. Not for direct use — use <Lottie> from ./Lottie. */
import { LottieLight } from 'lottie-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

const cache = new Map<string, object>()

export default function LottiePlayer({
  src,
  width,
  height,
  loop,
  fallback,
  className,
}: {
  src: string
  width: number
  height: number
  loop: boolean
  fallback: ReactNode
  className?: string
}) {
  const [data, setData] = useState<object | null>(cache.get(src) ?? null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (cache.has(src)) return
    let alive = true
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: object) => {
        cache.set(src, json)
        if (alive) setData(json)
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [src])

  if (failed || !data) return <>{fallback}</>
  return <LottieLight src={data} autoplay loop={loop} className={className} style={{ width, height }} aria-hidden />
}
