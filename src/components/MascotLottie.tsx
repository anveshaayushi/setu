/** Lazy-loaded Lottie player used by <Mascot lottieSrc="…" />. Not for direct use. */
import { Lottie } from 'lottie-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export default function MascotLottie({
  src,
  size,
  fallback,
  className,
}: {
  src: string
  size: number
  fallback: ReactNode
  className?: string
}) {
  const [data, setData] = useState<object | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json) => alive && setData(json))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [src])

  if (failed || !data) return <>{fallback}</>
  return <Lottie src={data} autoplay loop className={className} style={{ width: size, height: size }} />
}
