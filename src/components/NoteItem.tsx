import React from 'react';
import { Calendar, Tag, Trash2, Edit3 } from 'lucide-react';
import { Note } from '../types/Note';

interface NoteItemProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  isSelected?: boolean;
}

export const NoteItem: React.FC<NoteItemProps> = ({
  note,
  onEdit,
  onDelete,
  isSelected = false,
}) => {
  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getPreview = (content: string): string => {
    return content.length > 150 ? content.substring(0, 150) + '...' : content;
  };

  return (
    <div
      className={`group p-5 bg-white rounded-xl border transition-all duration-200 hover:shadow-lg cursor-pointer ${
        isSelected
          ? 'border-amber-300 shadow-lg ring-2 ring-amber-100'
          : 'border-slate-200 hover:border-slate-300'
      }`}
      onClick={() => onEdit(note)}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-slate-900 text-lg leading-tight">
          {note.title || 'Untitled'}
        </h3>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(note);
            }}
            className="p-2 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors duration-200"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-slate-600 leading-relaxed mb-4">
        {getPreview(note.content)}
      </p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-slate-500">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(note.updatedAt)}</span>
        </div>

        {note.tags.length > 0 && (
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-slate-400" />
            <div className="flex gap-1">
              {note.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs"
                >
                  {tag}
                </span>
              ))}
              {note.tags.length > 3 && (
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs">
                  +{note.tags.length - 3}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};