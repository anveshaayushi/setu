import type { Lang, LocalizedText } from '../api/types'

export const LANGUAGES: Record<Lang, { native: string; english: string; speech: string }> = {
  hi: { native: 'हिन्दी', english: 'Hindi', speech: 'hi-IN' },
  mr: { native: 'मराठी', english: 'Marathi', speech: 'mr-IN' },
  as: { native: 'অসমীয়া', english: 'Assamese', speech: 'as-IN' },
}

/** Read a LocalizedText in the student's language, falling back to English. */
export function localized(text: LocalizedText, lang: Lang): string {
  return text[lang] || text.en
}

/** Small UI strings in each language. Add keys here, never hard-code UI text in screens. */
const STRINGS = {
  continue: { hi: 'आगे बढ़ें', mr: 'पुढे चला', as: 'আগবাঢ়ক', en: 'Continue' },
  finish: { hi: 'पूरा करें', mr: 'पूर्ण करा', as: 'সম্পূৰ্ণ কৰক', en: 'Finish' },
  start: { hi: 'शुरू करें', mr: 'सुरू करा', as: 'আৰম্ভ কৰক', en: 'Start' },
  explain: { hi: 'समझाइए', mr: 'समजावून सांगा', as: 'বুজাই দিয়ক', en: 'Explain' },
  gotIt: { hi: 'समझ गया', mr: 'समजले', as: 'বুজি পালোঁ', en: 'Got it' },
  readerHint: {
    hi: 'वाक्य पर टैप करें = आसान · दबाकर रखें = सुनें',
    mr: 'वाक्यावर टॅप करा = सोपे · दाबून ठेवा = ऐका',
    as: 'বাক্যত টেপ কৰক = সহজ · হেঁচি ধৰক = শুনক',
    en: 'Tap a sentence = easier · Hold = listen',
  },
  retry: { hi: 'फिर से कोशिश करें', mr: 'पुन्हा प्रयत्न करा', as: 'আকৌ চেষ্টা কৰক', en: 'Try again' },
  offline: { hi: 'आप ऑफ़लाइन हैं', mr: 'तुम्ही ऑफलाइन आहात', as: 'আপুনি অফলাইন', en: 'You are offline' },
  check: { hi: 'जाँचें', mr: 'तपासा', as: 'পৰীক্ষা কৰক', en: 'Check' },
  correctTitle: { hi: 'बहुत बढ़िया!', mr: 'छान!', as: 'বৰ ভাল!', en: 'Great job!' },
  wrongTitle: { hi: 'कोई बात नहीं', mr: 'हरकत नाही', as: 'একো নাই', en: 'Not quite' },
  correctAnswer: { hi: 'सही उत्तर', mr: 'बरोबर उत्तर', as: 'শুদ্ধ উত্তৰ', en: 'Correct answer' },
  subjectQuestion: { hi: 'विषय प्रश्न', mr: 'विषय प्रश्न', as: 'বিষয় প্ৰশ্ন', en: 'Subject question' },
  englishQuestion: { hi: 'English प्रश्न', mr: 'English प्रश्न', as: 'English প্ৰশ্ন', en: 'English question' },
  chooseAnswer: { hi: 'सही उत्तर चुनें', mr: 'बरोबर उत्तर निवडा', as: 'শুদ্ধ উত্তৰ বাছক', en: 'Choose the right answer' },
} as const

export type StringKey = keyof typeof STRINGS

export function t(key: StringKey, lang: Lang | 'en'): string {
  return STRINGS[key][lang]
}
