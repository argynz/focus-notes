import type { Note } from './types'

interface Props {
  note: Note
}

export default function NoteCard({ note }: Props) {
  const statusColor: Record<string, string> = {
    draft: '#6b7280',
    active: '#2563eb',
    done: '#16a34a',
  }

  return (
    <li style={{
      background: note.isFocus ? '#fffbeb' : '#fff',
      border: note.isFocus ? '2px solid #f59e0b' : '1px solid #e5e7eb',
      borderRadius: 8,
      padding: 16,
    }}>
      <strong>{note.title}</strong>
      <p style={{ marginTop: 4, color: '#555' }}>{note.body}</p>
      <span style={{ fontSize: 12, color: statusColor[note.status], fontWeight: 600, marginTop: 8, display: 'block' }}>
        {note.status.toUpperCase()}
      </span>
    </li>
  )
}
