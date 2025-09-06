import { useState, useEffect } from 'react';
import { Note, NoteFilters } from '../types/Note';
import { loadNotes, saveNotes } from '../utils/storage';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filters, setFilters] = useState<NoteFilters>({
    searchQuery: '',
    selectedTag: null,
  });

  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = (note: Note) => {
    const existingIndex = notes.findIndex(n => n.id === note.id);
    if (existingIndex >= 0) {
      const updatedNotes = [...notes];
      updatedNotes[existingIndex] = note;
      setNotes(updatedNotes);
    } else {
      setNotes([note, ...notes]);
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = filters.searchQuery === '' || 
      note.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(filters.searchQuery.toLowerCase()));

    const matchesTag = filters.selectedTag === null || 
      note.tags.includes(filters.selectedTag);

    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(notes.flatMap(note => note.tags))).sort();

  return {
    notes: filteredNotes,
    allNotes: notes,
    filters,
    setFilters,
    addNote,
    deleteNote,
    allTags,
  };
};