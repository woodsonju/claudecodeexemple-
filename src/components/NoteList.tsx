import type { Note } from '../types/note'
import { NoteItem } from './NoteItem'

interface NoteListProps {
  notes: Note[]
  onDelete: (id: string) => void
}

export function NoteList({ notes, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-12">
        Aucune note pour le moment. Ajoutez-en une !
      </p>
    )
  }

  const sorted = [...notes].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  )

  return (
    <ul className="flex flex-col gap-4">
      {sorted.map(note => (
        <li key={note.id}>
          <NoteItem note={note} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}
