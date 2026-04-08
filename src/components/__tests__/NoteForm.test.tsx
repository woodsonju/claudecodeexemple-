import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteForm } from '../NoteForm'

const renderForm = (onAdd = vi.fn()) => ({
  onAdd,
  user: userEvent.setup(),
  ...render(<NoteForm onAdd={onAdd} />),
})

describe('NoteForm — rendering', () => {
  it('displays a title input', () => {
    renderForm()
    expect(screen.getByLabelText(/titre/i)).toBeInTheDocument()
  })

  it('displays a content textarea', () => {
    renderForm()
    expect(screen.getByLabelText(/contenu/i)).toBeInTheDocument()
  })

  it('displays a submit button', () => {
    renderForm()
    expect(screen.getByRole('button', { name: /ajouter/i })).toBeInTheDocument()
  })
})

describe('NoteForm — submission', () => {
  it('calls onAdd with the title and content on submit', async () => {
    const { onAdd, user } = renderForm()

    await user.type(screen.getByLabelText(/titre/i), 'My title')
    await user.type(screen.getByLabelText(/contenu/i), 'My content')
    await user.click(screen.getByRole('button', { name: /ajouter/i }))

    expect(onAdd).toHaveBeenCalledOnce()
    expect(onAdd).toHaveBeenCalledWith({ title: 'My title', content: 'My content' })
  })

  it('does not call onAdd when title is empty', async () => {
    const { onAdd, user } = renderForm()

    await user.type(screen.getByLabelText(/contenu/i), 'Content only')
    await user.click(screen.getByRole('button', { name: /ajouter/i }))

    expect(onAdd).not.toHaveBeenCalled()
  })

  it('resets the fields after submission', async () => {
    const { user } = renderForm()

    await user.type(screen.getByLabelText(/titre/i), 'Temp title')
    await user.type(screen.getByLabelText(/contenu/i), 'Temp content')
    await user.click(screen.getByRole('button', { name: /ajouter/i }))

    expect(screen.getByLabelText(/titre/i)).toHaveValue('')
    expect(screen.getByLabelText(/contenu/i)).toHaveValue('')
  })
})
