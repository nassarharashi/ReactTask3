import { useState } from 'react'

const initialComments = [
  { id: 1, text: 'First comment' },
  { id: 2, text: 'Another comment' },
]

function createComment(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.3) {
        resolve({ id: Date.now(), text })
      } else {
        reject(new Error('Server rejected the comment'))
      }
    }, 700)
  })
}

function Challenge09_OptimisticUpdates() {
  const [comments, setComments] = useState(initialComments)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!text.trim()) return
    const tempId = `temp-${Date.now()}`
    const optimistic = { id: tempId, text }
    setComments((prev) => [optimistic, ...prev])
    setText('')
    setStatus('Saving...')

    try {
      const saved = await createComment(optimistic.text)
      setComments((prev) =>
        prev.map((comment) => (comment.id === tempId ? saved : comment))
      )
      setStatus('Saved')
    } catch (error) {
      setComments((prev) => prev.filter((comment) => comment.id !== tempId))
      setStatus('Failed to save')
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a comment"
        />
        <button type="submit">Post</button>
      </form>
      <div style={{ marginTop: 8, fontSize: 12 }}>{status}</div>
      <ul style={{ marginTop: 12 }}>
        {comments.map((comment) => (
          <li key={comment.id}>{comment.text}</li>
        ))}
      </ul>
    </div>
  )
}

export default Challenge09_OptimisticUpdates
