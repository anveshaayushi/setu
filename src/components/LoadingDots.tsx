/**
 * LoadingDots — Lottie "three bouncing dots" with an optional label underneath.
 * @example <LoadingDots label="Reading your page…" />
 */
import { Lottie } from './Lottie'

export function LoadingDots({ label }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-1">
      <Lottie src="/lottie/loading.json" width={120} height={44} />
      {label && <p className="text-base font-bold text-muted">{label}</p>}
    </div>
  )
}
