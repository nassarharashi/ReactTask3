import { useEffect, useRef, useState } from 'react'

function Challenge07_PreventStaleClosure() {
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(true)
  const runningRef = useRef(running)

  useEffect(() => {
    runningRef.current = running
  }, [running])

  useEffect(() => {
    const id = setInterval(() => {
      if (runningRef.current) {
        setCount((c) => c + 1)
      }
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