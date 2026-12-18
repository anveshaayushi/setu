/**
 * BottomSheet — slides up from the bottom.
 *   tone 'correct' → green, 'wrong' → red (answer feedback; no backdrop, can't be dismissed by tapping outside)
 *   tone 'neutral' → white with dark backdrop (Explain, menus; tap outside or Esc closes)
 *
 * Props: open, tone, title, children, actionLabel + onAction (the one big button),
 *        onClose (neutral only), icon (optional ReactNode left of the title).
 *
 * @example
 *   <BottomSheet open={result === 'wrong'} tone="wrong" title="Not quite"
 *     actionLabel="Continue" onAction={next}>
 *     Correct answer: द्रव्यमान × वेग
 *   </BottomSheet>
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Button } from './Button'
import { CheckIcon, CloseIcon } from './icons'

export type SheetTone = 'correct' | 'wrong' | 'neutral'

export interface BottomSheetProps {
  open: boolean
  tone?: SheetTone
  title?: ReactNode
  children?: ReactNode
  actionLabel?: string
  onAction?: () => void
  onClose?: () => void
  icon?: ReactNode
}

const TONE = {
  correct: { bg: 'bg-primary-soft', title: 'text-primary-dark', button: 'primary' as const },
  wrong: { bg: 'bg-danger-soft', title: 'text-danger-dark', button: 'danger' as const },
  neutral: { bg: 'bg-white', title: 'text-ink', button: 'primary' as const },
}

export function BottomSheet({
  open,
  tone = 'neutral',
  title,
  children,
  actionLabel,
  onAction,
  onClose,
  icon,
}: BottomSheetProps) {
  const t = TONE[tone]
  const dismissable = tone === 'neutral' && !!onClose

  useEffect(() => {
    if (!open || !dismissable) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismissable, onClose])

  const defaultIcon =
    tone === 'correct' ? (
      <span className="grid size-10 place-items-center rounded-full bg-white text-primary">
        <CheckIcon className="size-6" />
      </span>
    ) : tone === 'wrong' ? (
      <span className="grid size-10 place-items-center rounded-full bg-white text-danger">
        <CloseIcon className="size-5" />
      </span>
    ) : null

  return (
    <AnimatePresence>
      {open && (
        <>
          {tone === 'neutral' && (
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={dismissable ? onClose : undefined}
            />
          )}
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal={tone === 'neutral'}
            className={cn(
              'fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[480px] px-4 pt-5 pb-safe',
              tone === 'neutral' ? 'rounded-t-3xl' : 'border-t-2 border-black/5',
              t.bg,
            )}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          >
            {tone === 'neutral' && <div className="mx-auto -mt-2 mb-3 h-1.5 w-10 rounded-full bg-line" />}
            {(title || icon || defaultIcon) && (
              <div className="mb-2 flex items-center gap-3">
                {icon ?? defaultIcon}
                {title && <h2 className={cn('text-2xl font-extrabold', t.title)}>{title}</h2>}
              </div>
            )}
            {children && (
              <div className={cn('mb-4 max-h-[50dvh] overflow-y-auto text-base leading-relaxed', t.title)}>{children}</div>
            )}
            {actionLabel && onAction && (
              <Button variant={t.button} fullWidth size="lg" onClick={onAction} autoFocus>
                {actionLabel}
              </Button>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
