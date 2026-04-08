import type { Note, NewNote } from '../types/note'

const STORAGE_KEY = 'notes'

export function getNotes(): Note[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  const parsed = JSON.parse(raw) as Array<Omit<Note, 'createdAt'> & { createdAt: string }>
  return parsed.map(n => ({ ...n, createdAt: new Date(n.createdAt) }))
}

export function saveNote(newNote: NewNote): Note {
  const note: Note = {
    ...newNote,
    id: crypto.randomUUID(),
    createdAt: new Date(),
  }
  const notes = getNotes()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...notes, note]))
  return note
}

export function deleteNote(id: string): void {
  const notes = getNotes().filter(n => n.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}

export function getNoteById(id: string): Note | null {
  return getNotes().find(n => n.id === id) ?? null
}
