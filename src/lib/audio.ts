/**
 * Read a sentence aloud: recorded audio for that level if present (from the offline cache first),
 * otherwise the phone's built-in speech (works offline on most Android phones).
 */
import type { Lang, Level, Sentence } from '../api/types'
import { playableAudioUrl } from '../db/audioCache'
import { LANGUAGES } from './i18n'
import { isMotherTongueLevel } from './levels'

let current: HTMLAudioElement | null = null

export function stopSpeaking() {
  current?.pause()
  current = null
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export async function speakSentence(sentence: Sentence, level: Level, lang: Lang): Promise<void> {
  stopSpeaking()
  const key = String(level) as keyof Sentence['audio']
  const text = sentence.levels[key]
  const url = sentence.audio[key]
  if (!url) return speakText(text, level, lang)
  const src = await playableAudioUrl(url)
  return new Promise((resolve) => {
    const a = new Audio(src)
    current = a
    a.onended = () => resolve()
    a.onerror = () => resolve(speakText(text, level, lang))
    void a.play().catch(() => resolve(speakText(text, level, lang)))
  })
}

export function speakText(text: string, level: Level, lang: Lang): Promise<void> {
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
