import { useEffect, useState } from 'react'
import type { Note, NoteStatus } from './types'
import NoteForm from './NoteForm'
import NoteList from './NoteList'
import FilterBar from './FilterBar'

const STORAGE_KEY = 'focus-notes'

type Filter = 'all' | NoteStatus

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Note[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])
  const [filter, setFilter] = useState<Filter>('all')

  const addNote = (note: Note) => setNotes(prev => [note, ...prev])

  const changeStatus = (id: string, status: NoteStatus) =>
    setNotes(prev => prev.map(n => n.id === id ? { ...n, status } : n))

  const setFocus = (id: string) =>
    setNotes(prev => prev.map(n => ({ ...n, isFocus: n.id === id ? !n.isFocus : false })))

  const visible = filter === 'all' ? notes : notes.filter(n => n.status === filter)
  const focusNote = notes.find(n => n.isFocus)

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 24 }}>Focus Notes</h1>
      <div style={{
        display: 'flex',
        gap: 16,
        marginBottom: 20,
        padding: '10px 14px',
        background: '#f3f4f6',
        borderRadius: 8,
        fontSize: 14,
        color: '#374151',
      }}>
        <span><strong>{notes.length}</strong> {notes.length === 1 ? 'note' : 'notes'}</span>
        <span style={{ color: '#9ca3af' }}>|</span>
        <span>
          Focus:{' '}
          {focusNote
            ? <strong style={{ color: '#d97706' }}>{focusNote.title}</strong>
            : <span style={{ color: '#9ca3af' }}>none</span>
          }
        </span>
      </div>
      <NoteForm onAdd={addNote} />
      <FilterBar active={filter} onChange={setFilter} />
      <NoteList notes={visible} onStatusChange={changeStatus} onFocus={setFocus} />
    </div>
  )
}
