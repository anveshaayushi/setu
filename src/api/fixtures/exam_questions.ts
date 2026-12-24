/**
 * Exam-style questions for the Writing dial (board-exam wording, English).
 * The contract has no "list exam questions" endpoint yet, so they live here; ids go to POST /write.
 */
import type { LocalizedText } from '../types'

export interface ExamQuestion {
  id: string
  lessonId: string
  marks: number
  text: string
  /** Same question in the mother tongue, shown small under the English. */
  hint: Omit<LocalizedText, 'en'>
}

export const EXAM_QUESTIONS: ExamQuestion[] = [
  { id: 'w_l1_1', lessonId: 'l1', marks: 2, text: 'What is a force? What can a force change?', hint: { hi: 'बल क्या है? बल क्या बदल सकता है?', mr: 'बल म्हणजे काय? बल काय बदलू शकते?', as: 'বল কি? বলে কি সলনি কৰিব পাৰে?' } },
  { id: 'w_l1_2', lessonId: 'l1', marks: 2, text: 'Define inertia. How does it depend on mass?', hint: { hi: 'जड़त्व की परिभाषा दीजिए। यह द्रव्यमान पर कैसे निर्भर करता है?', mr: 'जडत्वाची व्याख्या द्या. ते वस्तुमानावर कसे अवलंबून असते?', as: 'জড়তাৰ সংজ্ঞা দিয়া। ই ভৰৰ ওপৰত কেনেকৈ নিৰ্ভৰ কৰে?' } },
  { id: 'w_l2_1', lessonId: 'l2', marks: 3, text: "State Newton's first law of motion. Why is it called the law of inertia?", hint: { hi: 'न्यूटन का गति का प्रथम नियम लिखिए। इसे जड़त्व का नियम क्यों कहते हैं?', mr: 'न्यूटनचा गतीचा पहिला नियम लिहा. त्याला जडत्वाचा नियम का म्हणतात?', as: 'নিউটনৰ গতিৰ প্ৰথম সূত্ৰ লিখা। ইয়াক জড়তাৰ সূত্ৰ কিয় বোলে?' } },
  { id: 'w_l3_1', lessonId: 'l3', marks: 2, text: 'Define momentum. Write its SI unit.', hint: { hi: 'संवेग की परिभाषा दीजिए। इसका SI मात्रक लिखिए।', mr: 'संवेगाची व्याख्या द्या. त्याचे SI एकक लिहा.', as: 'ভৰবেগৰ সংজ্ঞা দিয়া। ইয়াৰ SI একক লিখা।' } },
  { id: 'w_l5_1', lessonId: 'l5', marks: 2, text: 'What is friction? Give one example where friction is useful.', hint: { hi: 'घर्षण क्या है? एक उदाहरण दीजिए जहाँ घर्षण उपयोगी है।', mr: 'घर्षण म्हणजे काय? घर्षण उपयोगी असल्याचे एक उदाहरण द्या.', as: 'ঘৰ্ষণ কি? ঘৰ্ষণ উপযোগী হোৱা এটা উদাহৰণ দিয়া।' } },
]
