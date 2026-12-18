/**
 * Screen — wrapper for EVERY page. Centres content at phone width, sticky header, one bottom action.
 *
 * Props:
 *   title        text in the header
 *   onBack       shows ← button        onClose  shows ✕ button (lessons)
 *   progress     0–1 → progress bar in the header (use on every lesson/quiz screen)
 *   header       custom header content (replaces title/back/progress)
 *   headerRight  small things at the right of the header (XP, streak)
 *   action       the ONE primary action, pinned to the bottom (usually a <Button fullWidth>)
 *   className    extra classes for the scrolling content area
 *
 * @example
 *   <Screen title="Choose your language" onBack={() => navigate(-1)}
 *     action={<Button fullWidth disabled={!lang} onClick={save}>Continue</Button>}>
 *     …cards…
 *   </Screen>
 */
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { BackIcon, CloseIcon } from './icons'
import { ProgressBar } from './ProgressBar'

export interface ScreenProps {
  title?: ReactNode
  onBack?: () => void
  onClose?: () => void
  progress?: number
  header?: ReactNode
  headerRight?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}

function IconButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="-ml-2 grid size-12 shrink-0 place-items-center rounded-full text-muted active:scale-90 active:bg-line/60"
    >
      {children}
    </button>
  )
}

export function Screen({ title, onBack, onClose, progress, header, headerRight, action, className, children }: ScreenProps) {
  const hasHeader = header || title || onBack || onClose || progress !== undefined || headerRight
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-white">
      {hasHeader && (
        <header className="sticky top-0 z-30 flex min-h-14 items-center gap-2 bg-white/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur">
          {header ?? (
            <>
              {onClose && (
                <IconButton onClick={onClose} label="Close">
                  <CloseIcon className="size-6" />
                </IconButton>
              )}
              {onBack && (
                <IconButton onClick={onBack} label="Back">
                  <BackIcon className="size-6" />
                </IconButton>
              )}
              {progress !== undefined ? (
                <ProgressBar value={progress} className="flex-1" />
              ) : (
                <h1 className="flex-1 truncate text-xl font-extrabold">{title}</h1>
              )}
              {headerRight}
            </>
          )}
        </header>
      )}
      <main className={cn('flex-1 px-4 py-4', className)}>{children}</main>
      {action && <footer className="sticky bottom-0 z-30 border-t-2 border-line bg-white px-4 pt-3 pb-safe">{action}</footer>}
    </div>
  )
}
