/** Last scan result (not saved between app restarts). */
import { create } from 'zustand'
import type { Sentence } from '../api/types'

interface ScanState {
  sentences: Sentence[]
  imageUrl: string | null
  setResult: (sentences: Sentence[], imageUrl: string | null) => void
}

export const useScanStore = create<ScanState>()((set) => ({
  sentences: [],
  imageUrl: null,
  setResult: (sentences, imageUrl) => set({ sentences, imageUrl }),
}))
