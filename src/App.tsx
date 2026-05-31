import { useState } from 'react'
import type { Note } from './types'
import NoteForm from './NoteForm'
import NoteList from './NoteList'

export default function App() {
  const [notes, setNotes] = useState<Note[]>([])

  const addNote = (note: Note) => setNotes(prev => [note, ...prev])

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 24 }}>Focus Notes</h1>
      <NoteForm onAdd={addNote} />
      <NoteList notes={notes} setNotes={setNotes} />
    </div>
  )
}
