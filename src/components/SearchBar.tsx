import React from 'react';
import { Search, Tag } from 'lucide-react';
import { NoteFilters } from '../types/Note';

interface SearchBarProps {
  filters: NoteFilters;
  onFiltersChange: (filters: NoteFilters) => void;
  availableTags: string[];
}

export const SearchBar: React.FC<SearchBarProps> = ({
  filters,
  onFiltersChange,
  availableTags,
}) => {
  return (
    <div className="mb-6 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search notes..."
          value={filters.searchQuery}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              searchQuery: e.target.value,
            })
          }
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 text-slate-700 placeholder-slate-400"
        />
      </div>

      {availableTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Tag className="w-4 h-4" />
            <span>Tags:</span>
          </div>
          <button
            onClick={() =>
              onFiltersChange({ ...filters, selectedTag: null })
            }
            className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
              filters.selectedTag === null
                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          {availableTags.map((tag) => (
            <button
              key={tag}
              onClick={() =>
                onFiltersChange({ ...filters, selectedTag: tag })
              }
              className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
                filters.selectedTag === tag
                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};