import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { AppData, Category, Note, Section } from '../../types';
import type { Changes } from './diff';

interface NotesDB extends DBSchema {
  categories: { key: string; value: Category };
  notes: { key: string; value: Note };
  sections: { key: string; value: Section };
}

const STORES = ['categories', 'notes', 'sections'] as const;
let dbPromise: Promise<IDBPDatabase<NotesDB>> | undefined;

function getDb() {
  dbPromise ??= openDB<NotesDB>('notes-app', 1, {
    upgrade(db) {
      for (const name of STORES) db.createObjectStore(name, { keyPath: 'id' });
    },
  });

  return dbPromise;
}

function byId<T extends { id: string }>(items: T[]): Record<string, T> {
  return Object.fromEntries(items.map((item) => [item.id, item]));
}

export async function loadData(): Promise<AppData> {
  const db = await getDb();
  const [categories, notes, sections] = await Promise.all([
    db.getAll('categories'),
    db.getAll('notes'),
    db.getAll('sections'),
  ]);

  return {
    categories: byId(categories),
    notes: byId(notes),
    sections: byId(sections),
  };
}

export async function saveChanges({ categories, notes, sections }: Changes) {
  const db = await getDb();
  const tx = db.transaction(STORES, 'readwrite');

  for (const item of categories.put) tx.objectStore('categories').put(item);
  for (const id of categories.remove) tx.objectStore('categories').delete(id);

  for (const item of notes.put) tx.objectStore('notes').put(item);
  for (const id of notes.remove) tx.objectStore('notes').delete(id);

  for (const item of sections.put) tx.objectStore('sections').put(item);
  for (const id of sections.remove) tx.objectStore('sections').delete(id);

  await tx.done;
}
