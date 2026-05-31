import type { Note, NoteStatus } from './types'
import NoteCard from './NoteCard'

interface Props {
  notes: Note[]
  onStatusChange: (id: string, status: NoteStatus) => void
  onFocus: (id: string) => void
}

export default function NoteList({ notes, onStatusChange, onFocus }: Props) {
  if (notes.length === 0) {
    return <p style={{ color: '#888' }}>No notes here. Add one or change the filter.</p>
  }

  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {notes.map(note => (
        <NoteCard key={note.id} note={note} onStatusChange={onStatusChange} onFocus={onFocus} />
      ))}
    </ul>
  )
}
