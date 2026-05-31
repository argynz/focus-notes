import type { Note } from './types'

interface Props {
  notes: Note[]
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>
}

export default function NoteList({ notes }: Props) {
  if (notes.length === 0) {
    return <p style={{ color: '#888' }}>No notes yet. Add one above.</p>
  }

  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {notes.map(note => (
        <li key={note.id} style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,.08)' }}>
          <strong>{note.title}</strong>
          <p style={{ marginTop: 4, color: '#555' }}>{note.body}</p>
          <span style={{ fontSize: 12, color: '#888', marginTop: 8, display: 'block' }}>{note.status}</span>
        </li>
      ))}
    </ul>
  )
}
