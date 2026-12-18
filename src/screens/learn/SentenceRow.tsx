/** One sentence in the reader: LevelDot + text. Tap = one level easier, long-press = listen. */
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { useState } from 'react'
import type { Lang, Level, Sentence } from '../../api/types'
import { BulbIcon, LevelDot, SpeakerIcon } from '../../components'
import { useLongPress } from '../../hooks/useLongPress'
import { speakSentence } from '../../lib/audio'
import { cn } from '../../lib/cn'
import { feedback } from '../../lib/feedback'

interface Props {
  sentence: Sentence
  level: Level
  lang: Lang
  explainGlow: boolean
  onEasier: () => void
  onExplain: () => void
}

export function SentenceRow({ sentence, level, lang, explainGlow, onEasier, onExplain }: Props) {
  const [speaking, setSpeaking] = useState(false)
  const nudge = useAnimationControls()
  const text = sentence.levels[String(level) as '1']

  const handlers = useLongPress({
    onTap: () => {
      if (level <= 1) {
        feedback.blocked()
        void nudge.start({ x: [0, -6, 6, 0], transition: { duration: 0.25 } })
        return
      }
      feedback.tap()
      onEasier()
    },
    onLongPress: () => {
      feedback.tap()
      setSpeaking(true)
      void speakSentence(sentence, level, lang).finally(() => setSpeaking(false))
    },
  })

  return (
    <div className="flex items-start gap-2">
      <motion.div
        animate={nudge}
        {...handlers}
        role="button"
        tabIndex={0}
        aria-label={`${text}. Tap for easier, hold to listen.`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && level > 1) onEasier()
        }}
        className={cn(
          'no-callout flex min-h-12 flex-1 cursor-pointer items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-75 active:bg-info-soft',
          speaking && 'bg-info-soft',
        )}
      >
        <LevelDot level={level} className="mt-2" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={level}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.14 }}
            className="flex-1 text-lg leading-relaxed"
          >
            {text}
          </motion.p>
        </AnimatePresence>
        {speaking && <SpeakerIcon className="mt-1.5 size-5 shrink-0 animate-pulse text-info" />}
      </motion.div>

      <motion.button
        type="button"
        onPointerDown={() => feedback.tap()}
        onClick={onExplain}
        aria-label="Explain this sentence"
        className={cn(
          'mt-1 grid size-12 shrink-0 place-items-center rounded-full border-2 transition-transform active:scale-90',
          explainGlow ? 'border-xp bg-xp-soft text-xp-dark' : 'border-line text-locked-dark',
        )}
        animate={
          explainGlow
            ? { boxShadow: ['0 0 0 0 rgba(245,184,0,0.6)', '0 0 0 10px rgba(245,184,0,0)'] }
            : { boxShadow: '0 0 0 0 rgba(0,0,0,0)' }
        }
        transition={explainGlow ? { duration: 1.4, repeat: Infinity } : undefined}
      >
        <BulbIcon className="size-6" />
      </motion.button>
    </div>
  )
}
