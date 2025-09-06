import React from 'react';
import { BookOpen, Plus } from 'lucide-react';

interface EmptyStateProps {
  onCreateNote: () => void;
  hasNotes: boolean;
  isFiltered: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onCreateNote,
  hasNotes,
  isFiltered,
}) => {
  if (isFiltered) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-medium text-slate-600 mb-2">
          No notes match your search
        </h3>
        <p className="text-slate-500">
          Try adjusting your search terms or filters
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mb-6">
        <BookOpen className="w-10 h-10 text-amber-600" />
      </div>
      <h2 className="text-2xl font-semibold text-slate-800 mb-3">
        Welcome to your Journal
      </h2>
      <p className="text-slate-600 mb-8 max-w-md">
        Start capturing your thoughts, ideas, and memories. Your first note is just a click away.
      </p>
      <button
        onClick={onCreateNote}
        className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-all duration-200 shadow-md hover:shadow-lg"
      >
        <Plus className="w-5 h-5" />
        Create your first note
      </button>
    </div>
  );
};