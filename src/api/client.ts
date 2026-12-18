/**
 * The ONE api object the whole app uses.
 * Switch with VITE_API_MODE=mock|real in .env (restart `npm run dev` after changing).
 * @example const chapter = await api.getChapter(CHAPTER_ID, 'hi')
 * Prefer the React hooks in ./queries.ts inside components.
 */
import { API_MODE } from '../config'
import { mockApi } from './mock'
import { realApi } from './real'
import type { Api } from './types'

export const api: Api = API_MODE === 'real' ? realApi : mockApi
