import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteItem } from '../NoteItem'
import type { Note } from '../../types/note'

const note: Note = {
  id: 'abc-123',
  title: 'Test title',
  content: 'Test content',
  createdAt: new Date('2026-04-08T10:00:00'),
}

const renderItem = (onDelete = vi.fn()) => ({
  onDelete,
  user: userEvent.setup(),
  ...render(<NoteItem note={note} onDelete={onDelete} />),
})

describe('NoteItem — rendering', () => {
  it('displays the note title', () => {
    renderItem()
    expect(screen.getByText('Test title')).toBeInTheDocument()
  })

  it('displays the note content', () => {
    renderItem()
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('displays the formatted date', () => {
    renderItem()
    expect(screen.getByText(/8 avril 2026/i)).toBeInTheDocument()
  })

  it('displays a delete button', () => {
    renderItem()
    expect(screen.getByRole('button', { name: /supprimer/i })).toBeInTheDocument()
  })
})

describe('NoteItem — deletion', () => {
  it('calls onDelete with the note id when delete button is clicked', async () => {
    const { onDelete, user } = renderItem()
    await user.click(screen.getByRole('button', { name: /supprimer/i }))
    expect(onDelete).toHaveBeenCalledOnce()
    expect(onDelete).toHaveBeenCalledWith('abc-123')
  })
})
