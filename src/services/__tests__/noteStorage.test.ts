import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getNotes, saveNote, deleteNote, getNoteById } from '../noteStorage'
import type { Note } from '../../types/note'

const STORAGE_KEY = 'notes'

const mockNote = (overrides: Partial<Note> = {}): Note => ({
  id: 'test-id-1',
  title: 'Test title',
  content: 'Test content',
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
  ...overrides,
})

const serializeNotes = (notes: Note[]): string =>
  JSON.stringify(notes.map(n => ({ ...n, createdAt: n.createdAt.toISOString() })))

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('getNotes', () => {
  it('returns an empty array when nothing is stored', () => {
    expect(getNotes()).toEqual([])
  })

  it('returns the notes stored in localStorage', () => {
    const notes = [mockNote(), mockNote({ id: 'test-id-2', title: 'Second' })]
    localStorage.setItem(STORAGE_KEY, serializeNotes(notes))

    const result = getNotes()

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: 'test-id-1', title: 'Test title' })
    expect(result[1]).toMatchObject({ id: 'test-id-2', title: 'Second' })
  })

  it('deserializes createdAt as a Date object', () => {
    const notes = [mockNote()]
    localStorage.setItem(STORAGE_KEY, serializeNotes(notes))

    const result = getNotes()

    expect(result[0].createdAt).toBeInstanceOf(Date)
  })
})

describe('saveNote', () => {
  it('persists the note to localStorage', () => {
    saveNote({ title: 'New note', content: 'Some content' })

    const stored = getNotes()
    expect(stored).toHaveLength(1)
    expect(stored[0]).toMatchObject({ title: 'New note', content: 'Some content' })
  })

  it('generates a unique id for the note', () => {
    saveNote({ title: 'Note A', content: '' })
    saveNote({ title: 'Note B', content: '' })

    const stored = getNotes()
    expect(stored[0].id).toBeTruthy()
    expect(stored[1].id).toBeTruthy()
    expect(stored[0].id).not.toBe(stored[1].id)
  })

  it('sets createdAt to the current date', () => {
    const before = new Date()
    saveNote({ title: 'Dated note', content: '' })
    const after = new Date()

    const stored = getNotes()
    expect(stored[0].createdAt).toBeInstanceOf(Date)
    expect(stored[0].createdAt.getTime()).toBeGreaterThanOrEqual(before.getTime())
    expect(stored[0].createdAt.getTime()).toBeLessThanOrEqual(after.getTime())
  })

  it('appends to existing notes without overwriting them', () => {
    saveNote({ title: 'First', content: '' })
    saveNote({ title: 'Second', content: '' })

    expect(getNotes()).toHaveLength(2)
  })
})

describe('deleteNote', () => {
  it('removes the note with the given id', () => {
    const notes = [mockNote({ id: 'id-to-delete' }), mockNote({ id: 'id-to-keep' })]
    localStorage.setItem(STORAGE_KEY, serializeNotes(notes))

    deleteNote('id-to-delete')

    const stored = getNotes()
    expect(stored).toHaveLength(1)
    expect(stored[0].id).toBe('id-to-keep')
  })

  it('does nothing when the id does not exist', () => {
    const notes = [mockNote()]
    localStorage.setItem(STORAGE_KEY, serializeNotes(notes))

    deleteNote('non-existent-id')

    expect(getNotes()).toHaveLength(1)
  })
})

describe('getNoteById', () => {
  it('returns the note matching the given id', () => {
    const notes = [mockNote({ id: 'target-id', title: 'Found it' })]
    localStorage.setItem(STORAGE_KEY, serializeNotes(notes))

    const result = getNoteById('target-id')

    expect(result).not.toBeNull()
    expect(result?.title).toBe('Found it')
  })

  it('returns null when no note matches the id', () => {
    localStorage.setItem(STORAGE_KEY, serializeNotes([mockNote()]))

    expect(getNoteById('ghost-id')).toBeNull()
  })

  it('returns null when storage is empty', () => {
    expect(getNoteById('any-id')).toBeNull()
  })
})
