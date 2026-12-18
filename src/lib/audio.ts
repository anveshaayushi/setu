/**
 * Read a sentence aloud: uses the recorded audio for that level if present,
 * otherwise the phone's built-in speech (works offline on most Android phones).
 */
import type { Lang, Level, Sentence } from '../api/types'
import { LANGUAGES } from './i18n'
import { isMotherTongueLevel } from './levels'

let current: HTMLAudioElement | null = null

export function stopSpeaking() {
  current?.pause()
  current = null
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function speakSentence(sentence: Sentence, level: Level, lang: Lang): Promise<void> {
  stopSpeaking()
  const url = sentence.audio[String(level) as keyof Sentence['audio']]
  if (url) {
    return new Promise((resolve) => {
      const a = new Audio(url)
      current = a
      a.onended = () => resolve()
      a.onerror = () => resolve(speakText(sentence.levels[String(level) as '1'], level, lang))
      void a.play().catch(() => resolve(speakText(sentence.levels[String(level) as '1'], level, lang)))
    })
  }
  return speakText(sentence.levels[String(level) as '1'], level, lang)
}

function speakText(text: string, level: Level, lang: Lang): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = isMotherTongueLevel(level) ? LANGUAGES[lang].speech : 'en-IN'
    u.rate = 0.9
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.speak(u)
  })
}
