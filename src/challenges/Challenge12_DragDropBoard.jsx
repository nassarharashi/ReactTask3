import { useState } from 'react'

const initialColumns = [
  {
    id: 'todo',
    title: 'Todo',
    cards: [
      { id: 'c1', text: 'Write brief' },
      { id: 'c2', text: 'Plan tasks' },
    ],
  },
  {
    id: 'doing',
    title: 'Doing',
    cards: [{ id: 'c3', text: 'Build UI' }],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [{ id: 'c4', text: 'Setup project' }],
  },
]

function Challenge12_DragDropBoard() {
  const [columns, setColumns] = useState(initialColumns)

  const handleDragStart = (event, fromColumnId, cardId) => {
    event.dataTransfer.setData(
      'text/plain',
      JSON.stringify({ fromColumnId, cardId })
    )
  }

  const handleDrop = (event, toColumnId) => {
    event.preventDefault()
    const dataText = event.dataTransfer.getData('text/plain')
    if (!dataText) return
    const data = JSON.parse(dataText)
    if (data.fromColumnId === toColumnId) return

    setColumns((prevColumns) => {
      let movedCard = null
      const nextColumns = prevColumns.map((column) => {
        if (column.id !== data.fromColumnId) return column
        const remaining = column.cards.filter((card) => {
          if (card.id === data.cardId) {
            movedCard = card
            return false
          }
          return true
        })
        return { ...column, cards: remaining }
      })

      if (!movedCard) return prevColumns

      return nextColumns.map((column) => {
        if (column.id !== toColumnId) return column
        return { ...column, cards: [...column.cards, movedCard] }
      })
    })
  }

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {columns.map((column) => (
        <div
          key={column.id}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => handleDrop(event, column.id)}
          style={{
            width: 220,
            padding: 8,
            border: '1px solid #ddd',
            borderRadius: 6,
            background: '#fafafa',
          }}
        >
          <strong>{column.title}</strong>
          <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
            {column.cards.map((card) => (
              <div
                key={card.id}
                draggable
                onDragStart={(event) =>
                  handleDragStart(event, column.id, card.id)
                }
                style={{
                  padding: 8,
                  borderRadius: 6,
                  background: '#fff',
                  border: '1px solid #e5e7eb',
                }}
              >
                {card.text}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Challenge12_DragDropBoard
