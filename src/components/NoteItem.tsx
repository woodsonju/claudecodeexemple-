import type { Note } from '../types/note'

interface NoteItemProps {
  note: Note
  onDelete: (id: string) => void
}

export function NoteItem({ note, onDelete }: NoteItemProps) {
  const formattedDate = note.createdAt.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <article className="bg-white rounded-xl shadow p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-base font-semibold text-gray-900">{note.title}</h2>
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          className="shrink-0 text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
        >
          Supprimer
        </button>
      </div>
      {note.content && (
        <p className="text-sm text-gray-700 whitespace-pre-wrap">{note.content}</p>
      )}
      <time className="text-xs text-gray-400">{formattedDate}</time>
    </article>
  )
}
