import { Component, useState } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error) {
    console.error('ErrorBoundary caught:', error)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <div style={{ marginBottom: 8 }}>
            Something went wrong: {this.state.error?.message}
          </div>
          <button onClick={this.handleReset}>Reset</button>
        </div>
      )
    }

    return this.props.children
  }
}

function BuggyCounter() {
  const [count, setCount] = useState(0)
  if (count >= 3) {
    throw new Error('Boom at 3')
  }
  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  )
}

function Challenge14_ErrorBoundary() {
  const [resetKey, setResetKey] = useState(0)

  return (
    <ErrorBoundary key={resetKey} onReset={() => setResetKey((k) => k + 1)}>
      <BuggyCounter />
    </ErrorBoundary>
  )
}

export default Challenge14_ErrorBoundary
