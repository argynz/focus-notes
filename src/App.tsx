import { useState } from 'react'
import type { Note } from './types'
import NoteList from './NoteList'

const SAMPLE: Note[] = [
  { id: '1', title: 'React hooks overview', body: 'useState, useEffect, useRef basics.', status: 'draft', isFocus: false },
  { id: '2', title: 'TypeScript generics', body: 'How to write reusable typed functions.', status: 'active', isFocus: true },
]

export default function App() {
  const [notes, setNotes] = useState<Note[]>(SAMPLE)

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 24 }}>Focus Notes</h1>
      <NoteList notes={notes} setNotes={setNotes} />
    </div>
  )
}
