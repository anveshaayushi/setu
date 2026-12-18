/** App-wide constants. */
export const CHAPTER_ID = 'phy11_laws_of_motion'
export const XP_PER_CORRECT = 10
export const XP_PER_LESSON = 20
export const API_MODE: 'mock' | 'real' = import.meta.env.VITE_API_MODE === 'real' ? 'real' : 'mock'
export const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')
