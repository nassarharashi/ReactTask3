import { useState } from 'react'

function MouseTracker({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  return (
    <div
      onMouseMove={(event) =>
        setPos({ x: event.clientX, y: event.clientY })
      }
      style={{ height: 160, border: '1px solid #ddd', borderRadius: 6 }}
    >
      {typeof children === 'function' ? children(pos) : null}
    </div>
  )
}

function Challenge15_RenderProps() {
  return (
    <MouseTracker>
      {(pos) => (
        <div style={{ padding: 12 }}>
          Mouse: {pos.x}, {pos.y}
        </div>
      )}
    </MouseTracker>
  )
}

export default Challenge15_RenderProps
