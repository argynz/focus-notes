import type { Note, NoteStatus } from './types'

const STATUS_ORDER: NoteStatus[] = ['draft', 'active', 'done']
const STATUS_COLOR: Record<NoteStatus, string> = {
  draft: '#6b7280',
  active: '#2563eb',
  done: '#16a34a',
}

interface Props {
  note: Note
  onStatusChange: (id: string, status: NoteStatus) => void
}

export default function NoteCard({ note, onStatusChange }: Props) {
  const currentIdx = STATUS_ORDER.indexOf(note.status)
  const nextStatus = STATUS_ORDER[(currentIdx + 1) % STATUS_ORDER.length]

  return (
    <li style={{
      background: note.isFocus ? '#fffbeb' : '#fff',
      border: note.isFocus ? '2px solid #f59e0b' : '1px solid #e5e7eb',
      borderRadius: 8,
      padding: 16,
    }}>
      <strong>{note.title}</strong>
      <p style={{ marginTop: 4, color: '#555', fontSize: 14 }}>{note.body}</p>
      <div style={{ marginTop: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: STATUS_COLOR[note.status], fontWeight: 600 }}>
          {note.status.toUpperCase()}
        </span>
        <button
          aria-label={`Change status to ${nextStatus}`}
          onClick={() => onStatusChange(note.id, nextStatus)}
          style={{ fontSize: 12, padding: '2px 10px', borderRadius: 4, border: '1px solid #d1d5db', cursor: 'pointer', background: '#f9fafb' }}
        >
          → {nextStatus}
        </button>
      </div>
    </li>
  )
}
