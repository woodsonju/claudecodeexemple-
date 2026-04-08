import { useState } from 'react'
import type { NewNote } from '../types/note'

interface NoteFormProps {
  onAdd: (note: NewNote) => void
}

export function NoteForm({ onAdd }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    onAdd({ title: title.trim(), content: content.trim() })
    setTitle('')
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="note-title" className="text-sm font-medium text-gray-700">
          Titre
        </label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Titre de la note"
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="note-content" className="text-sm font-medium text-gray-700">
          Contenu
        </label>
        <textarea
          id="note-content"
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Contenu de la note"
          rows={4}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      <button
        type="submit"
        className="self-end bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
      >
        Ajouter
      </button>
    </form>
  )
}
