import { memo, useMemo, useState } from 'react'

const items = Array.from({ length: 1500 }, (_, index) => ({
  id: index + 1,
  label: `Row ${index + 1}`,
}))

function slowRender(text) {
  let total = 0
  for (let i = 0; i < 3000; i += 1) {
    total += text.charCodeAt(i % text.length)
  }
  return total
}

function BeforeList({ query }) {
  return (
    <div style={{ height: 160, overflow: 'auto', border: '1px solid #ddd' }}>
      {items
        .filter((item) => item.label.toLowerCase().includes(query))
        .map((item) => (
          <div key={item.id}>
            {item.label} score {slowRender(item.label)}
          </div>
        ))}
    </div>
  )
}

const Row = memo(function Row({ item }) {
  return <div>{item.label}</div>
})

function AfterList({ query }) {
  const filtered = useMemo(() => {
    const lower = query.toLowerCase()
    return items.filter((item) => item.label.toLowerCase().includes(lower))
  }, [query])

  const containerHeight = 160
  const rowHeight = 22
  const visibleCount = Math.ceil(containerHeight / rowHeight)
  const [start, setStart] = useState(0)
  const end = Math.min(filtered.length, start + visibleCount + 4)

  return (
    <div
      style={{ height: containerHeight, overflow: 'auto', border: '1px solid #ddd' }}
      onScroll={(event) =>
        setStart(Math.floor(event.currentTarget.scrollTop / rowHeight))
      }
    >
      <div style={{ height: filtered.length * rowHeight }}>
        <div style={{ transform: `translateY(${start * rowHeight}px)` }}>
          {filtered.slice(start, end).map((item) => (
            <Row key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Challenge25_PerformanceProfiling() {
  const [query, setQuery] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Filter rows"
      />
      <div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>Before optimization</div>
        <BeforeList query={query.toLowerCase()} />
      </div>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>After optimization</div>
        <AfterList query={query} />
      </div>
    </div>
  )
}

export default Challenge25_PerformanceProfiling
