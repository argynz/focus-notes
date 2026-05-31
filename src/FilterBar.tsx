import type { NoteStatus } from './types'

type Filter = 'all' | NoteStatus

interface Props {
  active: Filter
  onChange: (f: Filter) => void
}

const OPTIONS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Draft', value: 'draft' },
  { label: 'Active', value: 'active' },
  { label: 'Done', value: 'done' },
]

export default function FilterBar({ active, onChange }: Props) {
  return (
    <div role="group" aria-label="Filter notes by status" style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
      {OPTIONS.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={{
            padding: '4px 14px',
            borderRadius: 16,
            border: '1px solid #d1d5db',
            cursor: 'pointer',
            fontWeight: active === opt.value ? 700 : 400,
            background: active === opt.value ? '#2563eb' : '#f9fafb',
            color: active === opt.value ? '#fff' : '#374151',
            fontSize: 13,
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
