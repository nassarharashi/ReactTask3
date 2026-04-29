import { useEffect, useReducer } from 'react'

const initialState = {
  past: [],
  present: 'Type here...',
  future: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'set':
      return {
        past: [...state.past, state.present],
        present: action.value,
        future: [],
      }
    case 'undo': {
      if (state.past.length === 0) return state
      const previous = state.past[state.past.length - 1]
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      }
    }
    case 'redo': {
      if (state.future.length === 0) return state
      const next = state.future[0]
      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      }
    }
    default:
      return state
  }
}

function Challenge11_UndoRedo() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (!event.ctrlKey) return
      const key = event.key.toLowerCase()
      if (key === 'z') {
        event.preventDefault()
        dispatch({ type: 'undo' })
      } else if (key === 'y') {
        event.preventDefault()
        dispatch({ type: 'redo' })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div>
      <textarea
        value={state.present}
        onChange={(event) =>
          dispatch({ type: 'set', value: event.target.value })
        }
        rows={5}
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button
          onClick={() => dispatch({ type: 'undo' })}
          disabled={state.past.length === 0}
        >
          Undo
        </button>
        <button
          onClick={() => dispatch({ type: 'redo' })}
          disabled={state.future.length === 0}
        >
          Redo
        </button>
      </div>
      <div style={{ marginTop: 8, fontSize: 12 }}>
        Past: {state.past.length} | Future: {state.future.length}
      </div>
    </div>
  )
}

export default Challenge11_UndoRedo
