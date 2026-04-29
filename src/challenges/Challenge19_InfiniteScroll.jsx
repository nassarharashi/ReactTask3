import { useEffect, useRef, useState } from 'react'

const pageSize = 20

function fetchPage(cursor = 0) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const items = Array.from({ length: pageSize }, (_, index) => {
        const id = cursor + index + 1
        return { id, label: `Item ${id}` }
      })
      const nextCursor = cursor + pageSize
      resolve({
        items,
        nextCursor,
        hasMore: nextCursor < 120,
      })
    }, 500)
  })
}

function Challenge19_InfiniteScroll() {
  const [items, setItems] = useState([])
  const [cursor, setCursor] = useState(0)
  const [isFetching, setIsFetching] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const fetchingRef = useRef(false)

  const loadMore = async () => {
    if (fetchingRef.current || !hasMore) return
    fetchingRef.current = true
    setIsFetching(true)
    const result = await fetchPage(cursor)
    setItems((prev) => [...prev, ...result.items])
    setCursor(result.nextCursor)
    setHasMore(result.hasMore)
    setIsFetching(false)
    fetchingRef.current = false
  }

  useEffect(() => {
    loadMore()
  }, [])

  const handleScroll = (event) => {
    const target = event.currentTarget
    if (target.scrollTop + target.clientHeight >= target.scrollHeight - 80) {
      loadMore()
    }
  }

  return (
    <div
      style={{ height: 240, overflow: 'auto', border: '1px solid #ddd' }}
      onScroll={handleScroll}
    >
      <ul style={{ margin: 0, padding: 12 }}>
        {items.map((item) => (
          <li key={item.id}>{item.label}</li>
        ))}
      </ul>
      <div style={{ padding: 12, fontSize: 12 }}>
        {isFetching ? 'Loading...' : hasMore ? 'Scroll for more' : 'No more'}
      </div>
    </div>
  )
}

export default Challenge19_InfiniteScroll
