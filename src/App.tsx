import { useNotes } from './hooks/useNotes'
import { NoteForm } from './components/NoteForm'
import { NoteList } from './components/NoteList'

function App() {
  const { notes, addNote, deleteNote } = useNotes()

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-8">
        <header>
          <h1 className="text-3xl font-bold text-gray-800">Notes</h1>
          <p className="text-sm text-gray-500 mt-1">{notes.length} note{notes.length !== 1 ? 's' : ''}</p>
        </header>
        <NoteForm onAdd={addNote} />
        <NoteList notes={notes} onDelete={deleteNote} />
      </div>
    </div>
  )
}

export default App