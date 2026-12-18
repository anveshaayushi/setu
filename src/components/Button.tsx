/**
 * Button — chunky 3D button. Press moves it down 4px (pure CSS, instant feedback).
 *
 * Props: variant 'primary' | 'secondary' | 'danger' | 'info' | 'ghost' (default primary)
 *        size 'md' | 'lg', fullWidth, loading, icon, + every normal <button> prop.
 *
 * @example
 *   <Button fullWidth onClick={next}>Continue</Button>
 *   <Button variant="secondary" icon={<SpeakerIcon className="size-5" />}>Listen</Button>
 */
import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { feedback } from '../lib/feedback'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'info' | 'ghost'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'md' | 'lg'
  fullWidth?: boolean
  loading?: boolean
  icon?: ReactNode
}

// The "3D" bottom edge is a hard shadow, so pressing doesn't shift the layout.
const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white shadow-[0_4px_0_var(--color-primary-dark)] hover:brightness-105',
  secondary: 'bg-white text-ink border-2 border-line shadow-[0_4px_0_var(--color-line)] hover:bg-gray-50',
  danger: 'bg-danger text-white shadow-[0_4px_0_var(--color-danger-dark)] hover:brightness-105',
  info: 'bg-info text-white shadow-[0_4px_0_var(--color-info-dark)] hover:brightness-105',
  ghost: 'bg-transparent text-info shadow-none',
}

const SIZES = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-14 px-6 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', fullWidth, loading, icon, className, children, disabled, onPointerDown, ...rest },
  ref,
) {
  const isDisabled = disabled || loading
  return (
    <button
      ref={ref}
      disabled={isDisabled}
      onPointerDown={(e) => {
        if (!isDisabled) feedback.tap()
        onPointerDown?.(e)
      }}
      className={cn(
        'relative inline-flex select-none items-center justify-center gap-2 rounded-chunky font-display font-extrabold tracking-wide',
        'transition-transform duration-75 active:translate-y-1 active:shadow-none',
        VARIANTS[variant],
        SIZES[size],
        fullWidth && 'w-full',
        isDisabled &&
          'pointer-events-none border-0 bg-locked text-white shadow-[0_4px_0_var(--color-locked-dark)]',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <span className="size-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white" aria-label="Loading" />
      ) : (
        icon
      )}
      {children}
    </button>
  )
})
