import { useMemo, useState } from 'react'

function HeadlessDropdown({ items, children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [highlightedIndex, setHighlightedIndex] = useState(0)

  const toggle = () => setIsOpen((prev) => !prev)

  const select = (item) => {
    setSelected(item)
    setIsOpen(false)
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      setIsOpen(false)
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIsOpen(true)
      setHighlightedIndex((prev) => (prev + 1) % items.length)
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setIsOpen(true)
      setHighlightedIndex((prev) =>
        prev === 0 ? items.length - 1 : prev - 1
      )
    }

    if (event.key === 'Enter' && isOpen) {
      event.preventDefault()
      select(items[highlightedIndex])
    }
  }

  const value = useMemo(
    () => ({
      isOpen,
      selected,
      toggle,
      select,
      highlightedIndex,
      setHighlightedIndex,
    }),
    [isOpen, selected, highlightedIndex]
  )

  return (
    <div tabIndex={0} onKeyDown={onKeyDown} style={{ outline: 'none' }}>
      {children(value)}
    </div>
  )
}

function Challenge16_HeadlessDropdown() {
  const items = ['Red', 'Green', 'Blue']

  return (
    <HeadlessDropdown items={items}>
      {({
        isOpen,
        selected,
        toggle,
        select,
        highlightedIndex,
        setHighlightedIndex,
      }) => (
        <div style={{ width: 200 }}>
          <button onClick={toggle} style={{ width: '100%' }}>
            {selected || 'Pick a color'}
          </button>
          {isOpen && (
            <div style={{ border: '1px solid #ddd', marginTop: 4 }}>
              {items.map((item, index) => (
                <div
                  key={item}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => select(item)}
                  style={{
                    padding: '6px 8px',
                    background: index === highlightedIndex ? '#f3f4f6' : '#fff',
                    cursor: 'pointer',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </HeadlessDropdown>
  )
}

export default Challenge16_HeadlessDropdown
