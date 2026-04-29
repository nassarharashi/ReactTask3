import { useEffect, useRef, useState } from 'react'

function createMockSocket() {
  let open = true
  const socket = {
    onopen: null,
    onmessage: null,
    onclose: null,
    send(message) {
      if (!open) return
      setTimeout(() => {
        socket.onmessage?.({ data: `Echo: ${message}` })
      }, 400)
    },
    close() {
      open = false
      clearInterval(timer)
      socket.onclose?.()
    },
  }

  setTimeout(() => socket.onopen?.(), 200)

  const timer = setInterval(() => {
    if (!open) return
    socket.onmessage?.({ data: 'Server ping ' + new Date().toLocaleTimeString() })
  }, 5000)

  return socket
}

function Challenge23_WebSocketChat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [status, setStatus] = useState('disconnected')
  const socketRef = useRef(null)
  const reconnectRef = useRef(null)

  useEffect(() => {
    const connect = () => {
      setStatus('connecting')
      const socket = createMockSocket()
      socketRef.current = socket

      socket.onopen = () => setStatus('connected')
      socket.onmessage = (event) =>
        setMessages((prev) => [...prev, { from: 'server', text: event.data }])
      socket.onclose = () => {
        setStatus('reconnecting')
        reconnectRef.current = setTimeout(connect, 1200)
      }
    }

    connect()
    return () => {
      clearTimeout(reconnectRef.current)
      socketRef.current?.close()
    }
  }, [])

  const send = () => {
    if (!input.trim()) return
    setMessages((prev) => [...prev, { from: 'me', text: input }])
    socketRef.current?.send(input)
    setInput('')
  }

  return (
    <div>
      <div style={{ fontSize: 12, marginBottom: 8 }}>Status: {status}</div>
      <div
        style={{
          height: 140,
          overflow: 'auto',
          border: '1px solid #ddd',
          padding: 8,
          marginBottom: 8,
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <strong>{msg.from}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type a message"
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  )
}

export default Challenge23_WebSocketChat
