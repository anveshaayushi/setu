/** Real FastAPI backend. Base URL from VITE_API_URL. */
import { API_URL } from '../config'
import type { Api } from './types'

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const isForm = init?.body instanceof FormData
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: isForm ? init?.headers : { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!res.ok) throw new ApiError(res.status, `${init?.method ?? 'GET'} ${path} failed: ${res.status}`)
  return res.json() as Promise<T>
}

const post = <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) })

export const realApi: Api = {
  createStudent: (req) => post('/students', req),
  submitPlacement: (req) => post('/placement', req),
  getChapter: (chapterId, lang) => request(`/chapters/${encodeURIComponent(chapterId)}?lang=${lang}`),
  getLevels: (studentId, chapterId) =>
    request(`/students/${encodeURIComponent(studentId)}/levels?chapter=${encodeURIComponent(chapterId)}`),
  postAnswers: (req) => post('/answers', req),
  explain: (req) => post('/explain', req),
  write: (req) => post('/write', req),
  scan: (image, studentId, lang) => {
    const form = new FormData()
    form.append('image', image, 'scan.jpg')
    form.append('student_id', studentId)
    form.append('lang', lang)
    return request('/scan', { method: 'POST', body: form })
  },
  getProgress: (studentId) => request(`/students/${encodeURIComponent(studentId)}/progress`),
  getDashboard: () => request('/dashboard'),
}
