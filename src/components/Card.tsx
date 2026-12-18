/**
 * Card — white rounded box. Becomes a tappable chunky button when you pass onClick.
 *
 * Props: state 'default' | 'selected' | 'correct' | 'wrong' (colours the border),
 *        onClick (makes it a button), disabled, className, children.
 *
 * @example
 *   <Card>Plain content</Card>
 *   <Card state={picked === i ? 'selected' : 'default'} onClick={() => setPicked(i)}>Option A</Card>
 */
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { feedback } from '../lib/feedback'

export type CardState = 'default' | 'selected' | 'correct' | 'wrong'

export interface CardProps {
  state?: CardState
  onClick?: () => void
  disabled?: boolean
  className?: string
  children: ReactNode
  ariaLabel?: string
}

const STATES: Record<CardState, string> = {
  default: 'border-line bg-white',
  selected: 'border-info bg-info-soft text-info-dark',
  correct: 'border-primary bg-primary-soft text-primary-dark',
  wrong: 'border-danger bg-danger-soft text-danger-dark',
}

const SHADOWS: Record<CardState, string> = {
  default: 'shadow-[0_4px_0_var(--color-line)]',
  selected: 'shadow-[0_4px_0_var(--color-info)]',
  correct: 'shadow-[0_4px_0_var(--color-primary)]',
  wrong: 'shadow-[0_4px_0_var(--color-danger)]',
}

export function Card({ state = 'default', onClick, disabled, className, children, ariaLabel }: CardProps) {
  const base = cn('w-full rounded-chunky border-2 p-4 text-left text-base', STATES[state], className)
  if (!onClick) return <div className={base}>{children}</div>
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={state === 'selected'}
      disabled={disabled}
      onPointerDown={() => !disabled && feedback.tap()}
      onClick={onClick}
      className={cn(
        base,
        'min-h-12 select-none transition-transform duration-75 active:translate-y-1 active:shadow-none',
        SHADOWS[state],
        disabled && 'pointer-events-none',
        disabled && state === 'default' && 'opacity-60',
      )}
    >
      {children}
    </button>
  )
}
