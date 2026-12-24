/**
 * Lottie — plays a Lottie JSON from /public/lottie (loaded lazily, light build, works offline).
 * Shows `fallback` (or an empty box of the same size) until ready.
 *
 * Props: src, width, height (px), loop (default true), fallback, className.
 * Files: /lottie/loading.json (3 bouncing dots), /lottie/success.json (green tick).
 *
 * @example <Lottie src="/lottie/success.json" width={96} height={96} loop={false} />
 */
import { lazy, Suspense } from 'react'
import type { ReactNode } from 'react'

const LottiePlayer = lazy(() => import('./LottiePlayer'))

export interface LottieProps {
  src: string
  width: number
  height: number
  loop?: boolean
  fallback?: ReactNode
  className?: string
}

export function Lottie({ src, width, height, loop = true, fallback, className }: LottieProps) {
  const box = fallback ?? <span className="inline-block" style={{ width, height }} />
  return (
    <Suspense fallback={box}>
      <LottiePlayer src={src} width={width} height={height} loop={loop} fallback={box} className={className} />
    </Suspense>
  )
}
