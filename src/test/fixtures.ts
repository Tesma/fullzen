import type { AppData } from '../types';

export const baseState: AppData = {
  categories: {
    c1: {
      id: 'c1',
      name: 'Work',
      color: '#111111',
      createdAt: 1,
      updatedAt: 1,
    },
    c2: {
      id: 'c2',
      name: 'Home',
      color: '#ffffff',
      createdAt: 1,
      updatedAt: 1,
    },
  },
  notes: {
    n1: {
      id: 'n1',
      categoryId: 'c1',
      title: 'Plan',
      thumbnailUrl: 'https://example.com/a.png',
      createdAt: 1,
      updatedAt: 1,
    },
    n2: {
      id: 'n2',
      categoryId: 'c2',
      title: 'Groceries',
      createdAt: 1,
      updatedAt: 1,
    },
  },
  sections: {
    s1: { id: 's1', noteId: 'n1', content: 'A', createdAt: 1, updatedAt: 1 },
    s3: { id: 's3', noteId: 'n1', content: 'C', createdAt: 1, updatedAt: 1 },
    s2: { id: 's2', noteId: 'n2', content: 'B', createdAt: 2, updatedAt: 2 },
  },
};
