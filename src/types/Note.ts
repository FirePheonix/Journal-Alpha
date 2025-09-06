export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

export interface NoteFilters {
  searchQuery: string;
  selectedTag: string | null;
}