/**
 * Small inline icons (no icon library = smaller bundle, works offline).
 * @example <FlameIcon className="size-6 text-streak" />
 */
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({ viewBox: '0 0 24 24', 'aria-hidden': true, ...p })

export const CloseIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
export const BackIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 5l-7 7 7 7" />
  </svg>
)
export const CheckIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const LockIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M7 10V8a5 5 0 0110 0v2h.5A1.5 1.5 0 0119 11.5v8a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 19.5v-8A1.5 1.5 0 016.5 10H7zm2.5 0h5V8a2.5 2.5 0 00-5 0v2z" />
  </svg>
)
export const FlameIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M12.6 1.5c.4 2.8-1 4.4-2.5 6C8.6 9.2 6.5 11 6.5 14.3A5.5 5.5 0 0012 20a5.5 5.5 0 005.5-5.6c0-2.6-1.2-4.4-2.4-5.7-.1 1.3-.7 2.3-1.7 2.8.4-3.6-.2-6.6-.8-10z" />
  </svg>
)
export const StarIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
  </svg>
)
export const SpeakerIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
    <path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />
  </svg>
)
export const BulbIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M12 2a7 7 0 00-4 12.7V17a1 1 0 001 1h6a1 1 0 001-1v-2.3A7 7 0 0012 2zM9 20h6v1a1 1 0 01-1 1h-4a1 1 0 01-1-1v-1z" />
  </svg>
)
export const BookIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M4 4.5A2.5 2.5 0 016.5 2H20v16H6.5a1 1 0 000 2H20v2H6.5A2.5 2.5 0 014 19.5v-15z" />
  </svg>
)
export const PenIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M16.9 3.1a2.5 2.5 0 013.5 3.5L8.6 18.4 3 20l1.6-5.6L16.9 3.1z" />
  </svg>
)
export const CameraIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M9 4l-1.5 2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-2.5L15 4H9zm3 4.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
  </svg>
)
