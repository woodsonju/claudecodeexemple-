import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteList } from '../NoteList'
import type { Note } from '../../types/note'

const noteA: Note = {
  id: '1',
  title: 'Older note',
  content: 'Content A',
  createdAt: new Date('2026-04-06T10:00:00'),
}

const noteB: Note = {
  id: '2',
  title: 'Newer note',
  content: 'Content B',
  createdAt: new Date('2026-04-08T10:00:00'),
}

describe('NoteList — empty state', () => {
  it('displays a message when there are no notes', () => {
    render(<NoteList notes={[]} onDelete={vi.fn()} />)
    expect(screen.getByText(/aucune note/i)).toBeInTheDocument()
  })

  it('does not display any NoteItem when list is empty', () => {
    render(<NoteList notes={[]} onDelete={vi.fn()} />)
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})

describe('NoteList — with notes', () => {
  it('displays all notes', () => {
    render(<NoteList notes={[noteA, noteB]} onDelete={vi.fn()} />)
    expect(screen.getByText('Older note')).toBeInTheDocument()
    expect(screen.getByText('Newer note')).toBeInTheDocument()
  })

  it('displays the most recent note first', () => {
    render(<NoteList notes={[noteA, noteB]} onDelete={vi.fn()} />)
    const articles = screen.getAllByRole('article')
    expect(articles[0]).toHaveTextContent('Newer note')
    expect(articles[1]).toHaveTextContent('Older note')
  })

  it('passes onDelete down to each NoteItem', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    render(<NoteList notes={[noteA]} onDelete={onDelete} />)
    await user.click(screen.getByRole('button', { name: /supprimer/i }))
    expect(onDelete).toHaveBeenCalledWith('1')
  })
})
