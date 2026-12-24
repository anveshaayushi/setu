/** Number of answers waiting to be sent (live from IndexedDB). const pending = usePendingSync() */
import { useEffect, useState } from 'react'
import { db } from '../db/dexie'

export function usePendingSync(): number {
  const [n, setN] = useState(0)
  useEffect(() => {
    let alive = true
    const read = () => void db.answerQueue.count().then((c) => alive && setN(c))
    read()
    const id = window.setInterval(read, 3000)
    window.addEventListener('online', read)
    return () => {
      alive = false
      window.clearInterval(id)
      window.removeEventListener('online', read)
    }
  }, [])
  return n
}
