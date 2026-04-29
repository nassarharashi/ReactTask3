import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const ToastContext = createContext(null)

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = (id) =>
    setToasts((prev) => prev.filter((toast) => toast.id !== id))

  const addToast = (message) => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((prev) => [...prev, { id, message }])
    setTimeout(() => removeToast(id), 2500)
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {createPortal(
        <div
          style={{
            position: 'fixed',
            right: 16,
            bottom: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                background: '#1f2937',
                color: '#fff',
                padding: '8px 12px',
                borderRadius: 6,
                minWidth: 180,
              }}
            >
              {toast.message}
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  )
}

function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

function ToastDemo() {
  const { addToast } = useToast()
  return (
    <button onClick={() => addToast('Toast at ' + new Date().toLocaleTimeString())}>
      Show toast
    </button>
  )
}

function Challenge10_ToastSystem() {
  return (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  )
}

export default Challenge10_ToastSystem
