import { useEffect, useState } from 'react'

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}

function Challenge05_useDebounce() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 400)

  return (
    <div>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type to search"
      />
      <div style={{ marginTop: 12 }}>Debounced: {debounced || '...'}</div>
    </div>
  )
}

export default Challenge05_useDebounce
