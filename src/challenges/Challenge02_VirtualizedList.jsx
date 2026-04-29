import { useMemo, useState } from 'react'

const totalItems = 10000
const rowHeight = 32
const containerHeight = 320
const buffer = 6

function Challenge02_VirtualizedList() {
  const [scrollTop, setScrollTop] = useState(0)

  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / rowHeight) - buffer
  )
  const visibleCount =
    Math.ceil(containerHeight / rowHeight) + buffer * 2
  const endIndex = Math.min(totalItems, startIndex + visibleCount)

  const items = useMemo(() => {
    const next = []
    for (let i = startIndex; i < endIndex; i += 1) {
      next.push(
        <div
          key={i}
          style={{ height: rowHeight, display: 'flex', alignItems: 'center' }}
        >
          Row #{i + 1}
        </div>
      )
    }
    return next
  }, [startIndex, endIndex])

  return (
    <div
      style={{
        height: containerHeight,
        overflow: 'auto',
        border: '1px solid #ddd',
        borderRadius: 6,
        padding: '0 8px',
      }}
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      <div style={{ height: totalItems * rowHeight, position: 'relative' }}>
        <div style={{ transform: `translateY(${startIndex * rowHeight}px)` }}>
          {items}
        </div>
      </div>
    </div>
  )
}

export default Challenge02_VirtualizedList
