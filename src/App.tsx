import React, { useState } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { NoteEditor } from './components/NoteEditor';
import { NoteItem } from './components/NoteItem';
import { SearchBar } from './components/SearchBar';
import { EmptyState } from './components/EmptyState';
import { useNotes } from './hooks/useNotes';
import { Note } from './types/Note';

function App() {
  const { notes, allNotes, filters, setFilters, addNote, deleteNote, allTags } = useNotes();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsEditorOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsEditorOpen(true);
  };

  const handleSaveNote = (note: Note) => {
    addNote(note);
    setIsEditorOpen(false);
    setEditingNote(null);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
    setEditingNote(null);
  };

  const isFiltered = filters.searchQuery !== '' || filters.selectedTag !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Journal</h1>
          </div>
          <p className="text-slate-600 text-lg">
            Your personal space for thoughts and ideas
          </p>
        </header>

        {/* Search and Filters */}
        {allNotes.length > 0 && (
          <SearchBar
            filters={filters}
            onFiltersChange={setFilters}
            availableTags={allTags}
          />
        )}

        {/* Create Note Button */}
        {allNotes.length > 0 && (
          <div className="flex justify-end mb-6">
            <button
              onClick={handleCreateNote}
              className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              New Note
            </button>
          </div>
        )}

        {/* Notes Grid */}
        {notes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={deleteNote}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            onCreateNote={handleCreateNote}
            hasNotes={allNotes.length > 0}
            isFiltered={isFiltered}
          />
        )}

        {/* Note Editor Modal */}
        {isEditorOpen && (
          <NoteEditor
            note={editingNote}
            onSave={handleSaveNote}
            onClose={handleCloseEditor}
          />
        )}
      </div>
    </div>
  );
}

export default App;
