import { useState } from 'react'
import type { Note } from './types'

interface Props {
  onAdd: (note: Note) => void
}

export default function NoteForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      body: body.trim(),
      status: 'draft',
      isFocus: false,
    })
    setTitle('')
    setBody('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label htmlFor="note-title" style={{ fontWeight: 600, fontSize: 14 }}>Title</label>
      <input
        id="note-title"
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Note title"
        style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 14 }}
      />
      <label htmlFor="note-body" style={{ fontWeight: 600, fontSize: 14 }}>Body</label>
      <textarea
        id="note-body"
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="What do you want to remember?"
        rows={3}
        style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 14, resize: 'vertical' }}
      />
      <button
        type="submit"
        style={{ alignSelf: 'flex-start', padding: '8px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
      >
        Add Note
      </button>
    </form>
  )
}
