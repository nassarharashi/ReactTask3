import { useCallback, useEffect, useState } from 'react'

const cache = new Map()
const subscribers = new Map()

function notify(key) {
  const subs = subscribers.get(key)
  if (!subs) return
  subs.forEach((fn) => fn())
}

function subscribe(key, fn) {
  const subs = subscribers.get(key) || new Set()
  subs.add(fn)
  subscribers.set(key, subs)
  return () => {
    subs.delete(fn)
    if (subs.size === 0) subscribers.delete(key)
  }
}

function getEntry(key) {
  if (!cache.has(key)) {
    cache.set(key, {
      data: null,
      error: null,
      updatedAt: 0,
      promise: null,
    })
  }
  return cache.get(key)
}

function useQuery(key, fetcher, staleTime = 2000) {
  const [state, setState] = useState(() => {
    const entry = getEntry(key)
    if (entry.updatedAt && Date.now() - entry.updatedAt < staleTime) {
      return { status: 'success', data: entry.data, error: null }
    }
    return { status: 'idle', data: entry.data, error: entry.error }
  })

  useEffect(() => {
    const update = () => {
      const entry = getEntry(key)
      if (entry.error) {
        setState({ status: 'error', data: entry.data, error: entry.error })
      } else if (entry.data) {
        setState({ status: 'success', data: entry.data, error: null })
      }
    }
    const unsubscribe = subscribe(key, update)

    const entry = getEntry(key)
    const isStale = Date.now() - entry.updatedAt > staleTime

    if (isStale && !entry.promise) {
      entry.promise = Promise.resolve()
        .then(() => {
          setState((prev) => ({ ...prev, status: 'loading' }))
          return fetcher()
        })
        .then((data) => {
          entry.data = data
          entry.error = null
          entry.updatedAt = Date.now()
          entry.promise = null
          notify(key)
        })
        .catch((error) => {
          entry.error = error
          entry.promise = null
          notify(key)
        })
    }

    return unsubscribe
  }, [key, fetcher, staleTime])

  return state
}

function mockFetch() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ value: 'Fresh data at ' + new Date().toLocaleTimeString() })
    }, 600)
  })
}

function Challenge22_QueryCache() {
  const fetcher = useCallback(() => mockFetch(), [])
  const queryA = useQuery('shared', fetcher, 2000)
  const queryB = useQuery('shared', fetcher, 2000)

  return (
    <div>
      <div>Query A: {queryA.status}</div>
      <div>Query B: {queryB.status}</div>
      <div style={{ marginTop: 8 }}>{queryA.data?.value || 'No data'}</div>
    </div>
  )
}

export default Challenge22_QueryCache
