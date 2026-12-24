import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'framer-motion'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import { onSynced, startAutoSync } from './db/sync'
import { preloadSounds } from './lib/feedback'
import './styles/index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    // offlineFirst: queries still run offline so they can fall back to IndexedDB
    queries: { networkMode: 'offlineFirst', retry: 1, refetchOnWindowFocus: false },
    mutations: { networkMode: 'offlineFirst' },
  },
})

registerSW({ immediate: true })
onSynced(() => {
  void queryClient.invalidateQueries({ queryKey: ['levels'] })
  void queryClient.invalidateQueries({ queryKey: ['progress'] })
})
startAutoSync()
window.addEventListener('pointerdown', preloadSounds, { once: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MotionConfig>
    </QueryClientProvider>
  </StrictMode>,
)
