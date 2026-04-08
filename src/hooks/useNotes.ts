import { useState } from 'react'
import { getNotes, saveNote, deleteNote as removeNote } from '../services/noteStorage'
import type { Note, NewNote } from '../types/note'

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => getNotes())

  function addNote(newNote: NewNote): void {
    saveNote(newNote)
    setNotes(getNotes())
  }

  function deleteNote(id: string): void {
    removeNote(id)
    setNotes(getNotes())
  }

  return { notes, addNote, deleteNote }
}
