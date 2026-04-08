import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useNotes } from '../useNotes'
import { saveNote } from '../../services/noteStorage'

beforeEach(() => {
  localStorage.clear()
})

describe('useNotes — initialization', () => {
  it('initializes with an empty array when localStorage is empty', () => {
    const { result } = renderHook(() => useNotes())

    expect(result.current.notes).toEqual([])
  })

  it('initializes with notes already stored in localStorage', () => {
    saveNote({ title: 'Persisted note', content: 'From storage' })

    const { result } = renderHook(() => useNotes())

    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0]).toMatchObject({
      title: 'Persisted note',
      content: 'From storage',
    })
  })
})

describe('useNotes — addNote', () => {
  it('adds a new note to the state', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'New note', content: 'Some content' })
    })

    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0]).toMatchObject({
      title: 'New note',
      content: 'Some content',
    })
  })

  it('assigns an id and createdAt to the new note', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'Dated', content: '' })
    })

    expect(result.current.notes[0].id).toBeTruthy()
    expect(result.current.notes[0].createdAt).toBeInstanceOf(Date)
  })

  it('appends notes without removing existing ones', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'First', content: '' })
    })
    act(() => {
      result.current.addNote({ title: 'Second', content: '' })
    })

    expect(result.current.notes).toHaveLength(2)
  })

  it('persists the new note to localStorage', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'Saved', content: 'Check storage' })
    })

    const { result: result2 } = renderHook(() => useNotes())
    expect(result2.current.notes).toHaveLength(1)
    expect(result2.current.notes[0].title).toBe('Saved')
  })
})

describe('useNotes — deleteNote', () => {
  it('removes the note with the given id from the state', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'To delete', content: '' })
    })

    const id = result.current.notes[0].id

    act(() => {
      result.current.deleteNote(id)
    })

    expect(result.current.notes).toHaveLength(0)
  })

  it('keeps other notes when deleting one', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'Keep me', content: '' })
      result.current.addNote({ title: 'Delete me', content: '' })
    })

    const idToDelete = result.current.notes.find(n => n.title === 'Delete me')!.id

    act(() => {
      result.current.deleteNote(idToDelete)
    })

    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0].title).toBe('Keep me')
  })

  it('persists the deletion to localStorage', () => {
    const { result } = renderHook(() => useNotes())

    act(() => {
      result.current.addNote({ title: 'Temporary', content: '' })
    })

    const id = result.current.notes[0].id

    act(() => {
      result.current.deleteNote(id)
    })

    const { result: result2 } = renderHook(() => useNotes())
    expect(result2.current.notes).toHaveLength(0)
  })
})
