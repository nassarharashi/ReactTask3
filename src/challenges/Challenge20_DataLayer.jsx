import { useEffect, useMemo, useState } from 'react'

function createStore(reducer, initialState, middlewares = []) {
  let state = initialState
  const listeners = new Set()

  const getState = () => state

  const baseDispatch = (action) => {
    state = reducer(state, action)
    listeners.forEach((listener) => listener(state))
    return action
  }

  let dispatch = baseDispatch
  const middlewareApi = {
    getState,
    dispatch: (action) => dispatch(action),
  }

  dispatch = middlewares.reduceRight(
    (next, middleware) => middleware(middlewareApi)(next),
    baseDispatch
  )

  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  return { getState, dispatch, subscribe }
}

const logger = ({ getState }) => (next) => (action) => {
  console.log('dispatch', action)
  const result = next(action)
  console.log('state', getState())
  return result
}

function reducer(state, action) {
  switch (action.type) {
    case 'inc':
      return { count: state.count + 1 }
    case 'dec':
      return { count: state.count - 1 }
    default:
      return state
  }
}

function Challenge20_DataLayer() {
  const store = useMemo(
    () => createStore(reducer, { count: 0 }, [logger]),
    []
  )
  const [state, setState] = useState(store.getState())

  useEffect(() => store.subscribe(setState), [store])

  return (
    <div>
      <div style={{ marginBottom: 8 }}>Count: {state.count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => store.dispatch({ type: 'dec' })}>-</button>
        <button onClick={() => store.dispatch({ type: 'inc' })}>+</button>
      </div>
    </div>
  )
}

export default Challenge20_DataLayer
