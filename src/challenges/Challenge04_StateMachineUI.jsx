import { useState } from 'react'

function mockLogin() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.35) resolve(true)
      else reject(new Error('Invalid credentials'))
    }, 700)
  })
}

function Challenge04_StateMachineUI() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      await mockLogin()
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setMessage(error.message)
    }
  }

  let statusText = ''
  switch (status) {
    case 'idle':
      statusText = 'Enter your credentials.'
      break
    case 'loading':
      statusText = 'Logging in...'
      break
    case 'success':
      statusText = 'Welcome back!'
      break
    case 'error':
      statusText = message || 'Login failed.'
      break
    default:
      statusText = ''
  }

  return (
    <div style={{ maxWidth: 320 }}>
      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Username
          <input name="username" style={{ width: '100%', marginTop: 4 }} />
        </label>
        <label style={{ display: 'block', marginBottom: 12 }}>
          Password
          <input
            name="password"
            type="password"
            style={{ width: '100%', marginTop: 4 }}
          />
        </label>
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Loading...' : 'Login'}
        </button>
      </form>
      <div style={{ marginTop: 12 }}>{statusText}</div>
    </div>
  )
}

export default Challenge04_StateMachineUI
