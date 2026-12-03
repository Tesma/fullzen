export type Id = string;

export interface Category {
  id: Id;
  name: string;
  color: string;
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: Id;
  categoryId: Id;
  title: string;
  thumbnailUrl?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Section {
  id: Id;
  noteId: Id;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface AppData {
  categories: Record<Id, Category>;
  notes: Record<Id, Note>;
  sections: Record<Id, Section>;
}
