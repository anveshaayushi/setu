/**
 * Sound + vibration feedback. Fire these on the pointer event itself so feedback is < 100 ms.
 * @example feedback.correct()   feedback.wrong()   feedback.tap()   feedback.complete()
 */
import { useAppStore } from '../store/useAppStore'

export type SoundName = 'correct' | 'wrong' | 'xp' | 'tap' | 'complete'

const cache = new Map<SoundName, HTMLAudioElement>()

function getAudio(name: SoundName): HTMLAudioElement {
  let a = cache.get(name)
  if (!a) {
    a = new Audio(`/sounds/${name}.wav`)
    a.preload = 'auto'
    cache.set(name, a)
  }
  return a
}

/** Preload all sounds (call once after first user tap). */
export function preloadSounds() {
  ;(['correct', 'wrong', 'xp', 'tap', 'complete'] as SoundName[]).forEach(getAudio)
}

export function playSound(name: SoundName) {
  if (!useAppStore.getState().soundOn) return
  const a = getAudio(name)
  try {
    a.currentTime = 0
    void a.play().catch(() => {})
  } catch {
    /* ignore */
  }
}

export function vibrate(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* ignore — iOS has no vibrate */
  }
}

export const feedback = {
  tap: () => {
    vibrate(8)
  },
  correct: () => {
    playSound('correct')
    vibrate(30)
  },
  wrong: () => {
    playSound('wrong')
    vibrate([60, 40, 60])
  },
  xp: () => playSound('xp'),
  /** Fanfare — lesson complete, placement finished. */
  complete: () => {
    playSound('complete')
    vibrate([40, 60, 40, 60, 120])
  },
  blocked: () => vibrate([20, 30, 20]),
}
