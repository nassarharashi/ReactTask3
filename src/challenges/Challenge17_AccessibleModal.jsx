import { useEffect, useRef, useState } from 'react'

const focusableSelector =
  'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'

function Challenge17_AccessibleModal() {
  const [open, setOpen] = useState(false)
  const modalRef = useRef(null)
  const lastFocusedRef = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocusedRef.current = document.activeElement
    const focusables = modalRef.current?.querySelectorAll(focusableSelector)
    const first = focusables?.[0]
    first?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const nodes = modalRef.current?.querySelectorAll(focusableSelector) || []
      if (nodes.length === 0) return
      const firstNode = nodes[0]
      const lastNode = nodes[nodes.length - 1]

      if (event.shiftKey && document.activeElement === firstNode) {
        event.preventDefault()
        lastNode.focus()
      } else if (!event.shiftKey && document.activeElement === lastNode) {
        event.preventDefault()
        firstNode.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      lastFocusedRef.current?.focus?.()
    }
  }, [open])

  return (
    <div>
      <button onClick={() => setOpen(true)}>Open modal</button>
      {open && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.4)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            style={{
              background: '#fff',
              padding: 16,
              borderRadius: 8,
              minWidth: 260,
            }}
          >
            <h3 style={{ marginTop: 0 }}>Accessible Modal</h3>
            <p>Focus is trapped inside. Press ESC to close.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setOpen(false)}>Close</button>
              <button>Action</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Challenge17_AccessibleModal
