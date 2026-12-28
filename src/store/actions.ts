import type { AppData, Id, Section } from '../types';

export type Action =
  // category
  | {
      type: 'category/add';
      payload: { id: Id; name: string; color: string; now: number };
    }
  | {
      type: 'category/update';
      payload: { id: Id; name?: string; color?: string; now: number };
    }
  | { type: 'category/delete'; payload: { id: Id } }
  | { type: 'category/restore'; payload: { id: Id; data: AppData } }
  //note
  | {
      type: 'note/add';
      payload: {
        id: Id;
        categoryId: Id;
        title: string;
        thumbnailUrl?: string | null;
        now: number;
      };
    }
  | {
      type: 'note/update';
      payload: {
        id: Id;
        title?: string;
        thumbnailUrl?: string | null;
        now: number;
      };
    }
  | { type: 'note/delete'; payload: { id: Id } }
  | { type: 'note/restore'; payload: { id: Id; data: AppData } }
  //section
  | {
      type: 'section/add';
      payload: { id: Id; noteId: Id; content: string; now: number };
    }
  | {
      type: 'section/update';
      payload: { id: Id; content: string; now: number };
    }
  | { type: 'section/delete'; payload: { id: Id } }
  | { type: 'section/restore'; payload: { section: Section } };
