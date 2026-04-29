import { memo, useCallback, useMemo, useState } from 'react'

const itemsData = Array.from({ length: 400 }, (_, index) => ({
  id: index + 1,
  label: `Item ${index + 1}`,
  active: index % 3 === 0,
}))

function heavyScore(text, query) {
  let total = 0
  const target = `${text}-${query}`
  for (let i = 0; i < 2000; i += 1) {
    total += target.charCodeAt(i % target.length)
  }
  return total % 1000
}

const ItemRow = memo(function ItemRow({ item, onSelect }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span>{item.label}</span>
      <button onClick={() => onSelect(item.id)}>Select</button>
    </div>
  )
})

function Challenge21_ComplexMemoization() {
  const [query, setQuery] = useState('')
  const [onlyActive, setOnlyActive] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const filtered = useMemo(() => {
    return itemsData.filter((item) => {
      if (onlyActive && !item.active) return false
      if (!query) return true
      return item.label.toLowerCase().includes(query.toLowerCase())
    })
  }, [query, onlyActive])

  const scored = useMemo(() => {
    return filtered.map((item) => ({
      ...item,
      score: heavyScore(item.label, query),
    }))
  }, [filtered, query])

  const onSelect = useCallback((id) => setSelectedId(id), [])

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter"
        />
        <label style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={onlyActive}
            onChange={(event) => setOnlyActive(event.target.checked)}
          />
          Only active
        </label>
      </div>
      <div style={{ fontSize: 12, marginBottom: 8 }}>
        Items: {scored.length} | Selected: {selectedId || 'None'}
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        {scored.slice(0, 30).map((item) => (
          <ItemRow key={item.id} item={item} onSelect={onSelect} />
        ))}
      </div>
    </div>
  )
}

export default Challenge21_ComplexMemoization
