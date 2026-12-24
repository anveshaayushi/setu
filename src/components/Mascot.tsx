/**
 * Mascot — "Setu", our own bridge-shaped buddy (original design, SVG, works offline).
 *
 * Props: pose 'idle' | 'happy' | 'cheer' | 'sad' | 'thinking' | 'loading' (default idle),
 *        size px (default 120), animate (default true), lottieSrc (optional URL of a Lottie
 *        JSON in /public/lottie — loaded lazily, SVG shows until it's ready), className.
 *
 * @example
 *   <Mascot pose="happy" size={140} />
 *   <Mascot pose="loading" />                      // while waiting for the API
 *   <Mascot lottieSrc="/lottie/celebrate.json" />  // when the designer exports one
 */
import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import type { TargetAndTransition, Transition } from 'framer-motion'
import { cn } from '../lib/cn'

export type MascotPose = 'idle' | 'happy' | 'cheer' | 'sad' | 'thinking' | 'loading'

export interface MascotProps {
  pose?: MascotPose
  size?: number
  animate?: boolean
  lottieSrc?: string
  className?: string
}

const LottiePlayer = lazy(() => import('./LottiePlayer'))

const BODY = '#1fa3c4'
const BODY_DARK = '#137a94'
const BELLY = '#c9eef7'
const INK = '#1f2933'

const MOTION: Record<MascotPose, { animate: TargetAndTransition; transition: Transition }> = {
  idle: { animate: { y: [0, -3, 0] }, transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } },
  happy: { animate: { y: [0, -10, 0] }, transition: { duration: 0.55, repeat: Infinity, repeatDelay: 0.9 } },
  cheer: { animate: { y: [0, -14, 0], rotate: [0, -4, 4, 0] }, transition: { duration: 0.6, repeat: Infinity, repeatDelay: 0.4 } },
  sad: { animate: { rotate: [0, -2, 0] }, transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
  thinking: { animate: { rotate: [0, 3, 0] }, transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } },
  loading: { animate: { y: [0, -8, 0] }, transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' } },
}

/** Entrance (scale/opacity) runs once; only the pose motion loops. */
const ENTER: Transition = { duration: 0.2 }

function Mouth({ pose }: { pose: MascotPose }) {
  switch (pose) {
    case 'happy':
      return <path d="M50 72 Q60 86 70 72 Z" fill="#7a2e3a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    case 'cheer':
      return (
        <g>
          <path d="M47 70 Q60 92 73 70 Z" fill="#7a2e3a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <path d="M53 80 Q60 85 67 80 Q60 88 53 80 Z" fill="#ff8fa3" />
        </g>
      )
    case 'sad':
      return <path d="M52 81 Q60 74 68 81" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    case 'thinking':
      return <path d="M55 78 H66" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    case 'loading':
      return <ellipse cx={60} cy={77} rx={3.5} ry={4} fill="#7a2e3a" stroke={INK} strokeWidth={2} />
    default:
      return <path d="M52 74 Q60 81 68 74" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  }
}

function Eyes({ pose }: { pose: MascotPose }) {
  const look = pose === 'thinking' ? { dx: 2, dy: -3 } : pose === 'sad' ? { dx: 0, dy: 2 } : { dx: 0, dy: 0 }
  if (pose === 'cheer') {
    // happy closed eyes ^ ^
    return (
      <g fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round">
        <path d="M41 60 Q48 51 55 60" />
        <path d="M65 60 Q72 51 79 60" />
      </g>
    )
  }
  return (
    <motion.g
      style={{ originY: '58px' }}
      animate={pose === 'idle' ? { scaleY: [1, 1, 0.1, 1] } : undefined}
      transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
    >
      {[48, 72].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={58} r={9.5} fill="#fff" stroke={INK} strokeWidth={2} />
          <circle cx={cx + look.dx} cy={59 + look.dy} r={4.8} fill={INK} />
          <circle cx={cx + look.dx + 1.8} cy={57 + look.dy} r={1.6} fill="#fff" />
        </g>
      ))}
    </motion.g>
  )
}

function MascotSvg({ pose, size }: { pose: MascotPose; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Setu mascot, ${pose}`}>
      <ellipse cx={60} cy={113} rx={32} ry={5} fill="#000" opacity={0.08} />

      {/* arms */}
      {pose === 'cheer' && (
        <g stroke={BODY_DARK} strokeWidth={9} strokeLinecap="round">
          <path d="M26 70 L12 46" />
          <path d="M94 70 L108 46" />
        </g>
      )}
      {pose === 'happy' && (
        <g stroke={BODY_DARK} strokeWidth={9} strokeLinecap="round">
          <path d="M94 72 L109 56" />
        </g>
      )}

      {/* sprout on top */}
      <path d="M60 26 V15" stroke="#127552" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M60 17 Q67 7 76 11 Q70 20 60 17 Z" fill="#1a9e6e" />
      <path d="M60 19 Q53 11 46 15 Q52 22 60 19 Z" fill="#1a9e6e" />

      {/* bridge-arch body */}
      <path
        d="M22 104 V62 a38 38 0 0 1 76 0 V104 a6 6 0 0 1 -6 6 H76 a4 4 0 0 1 -4 -4 V98 a12 12 0 0 0 -24 0 V106 a4 4 0 0 1 -4 4 H28 a6 6 0 0 1 -6 -6 Z"
        fill={BODY}
        stroke={BODY_DARK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <ellipse cx={60} cy={66} rx={27} ry={22} fill={BELLY} />

      {/* sad brows */}
      {pose === 'sad' && (
        <g stroke={INK} strokeWidth={3} strokeLinecap="round">
          <path d="M40 46 L53 43" />
          <path d="M80 46 L67 43" />
        </g>
      )}
      {pose === 'thinking' && <path d="M66 44 Q73 39 80 43" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />}

      <Eyes pose={pose} />

      <ellipse cx={38} cy={73} rx={5} ry={3} fill="#ff8fa3" opacity={0.7} />
      <ellipse cx={82} cy={73} rx={5} ry={3} fill="#ff8fa3" opacity={0.7} />

      <Mouth pose={pose} />

      {pose === 'sad' && <path d="M83 66 q3 6 0 8 q-3 -2 0 -8 Z" fill="#7cc4f2" />}
      {pose === 'thinking' && (
        <g>
          <circle cx={98} cy={30} r={11} fill="#fff" stroke={INK} strokeWidth={2} />
          <text x={98} y={35} textAnchor="middle" fontSize={15} fontWeight={800} fill="#2b7de9" fontFamily="Baloo 2, sans-serif">?</text>
        </g>
      )}
    </svg>
  )
}

export function Mascot({ pose = 'idle', size = 120, animate = true, lottieSrc, className }: MascotProps) {
  const svg = (
    <motion.div
      key={pose}
      className={cn('inline-block', className)}
      style={{ width: size, height: size }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={animate ? { scale: 1, opacity: 1, ...MOTION[pose].animate } : { scale: 1, opacity: 1 }}
      transition={{ ...MOTION[pose].transition, scale: ENTER, opacity: ENTER }}
    >
      <MascotSvg pose={pose} size={size} />
    </motion.div>
  )
  if (!lottieSrc) return svg
  return (
    <Suspense fallback={svg}>
      <LottiePlayer src={lottieSrc} width={size} height={size} loop fallback={svg} className={className} />
    </Suspense>
  )
}
