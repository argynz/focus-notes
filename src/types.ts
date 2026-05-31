export type NoteStatus = 'draft' | 'active' | 'done'

export interface Note {
  id: string
  title: string
  body: string
  status: NoteStatus
  isFocus: boolean
}
