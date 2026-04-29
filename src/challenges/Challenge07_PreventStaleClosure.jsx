import { useEffect, useRef, useState } from 'react'

function Challenge07_PreventStaleClosure() {
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(true)
  const countRef = useRef(count)
  const runningRef = useRef(running)

  useEffect(() => {
    countRef.current = count
  }, [count])

  useEffect(() => {
    runningRef.current = running
  }, [running])

  useEffect(() => {
    const id = setInterval(() => {
      if (!runningRef.current) return
      setCount((current) => {
        const next = current + 1
        countRef.current = next
        return next
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <div style={{ fontSize: 24, marginBottom: 8 }}>{count}</div>
      <button onClick={() => setRunning((prev) => !prev)}>
        {running ? 'Pause' : 'Resume'}
      </button>
    </div>
  )
}

export default Challenge07_PreventStaleClosure
