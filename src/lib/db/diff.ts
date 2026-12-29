import type { AppData, Category, Id, Note, Section } from '../../types';

export interface TableChanges<T> {
  put: T[];
  remove: Id[];
}

export interface Changes {
  categories: TableChanges<Category>;
  notes: TableChanges<Note>;
  sections: TableChanges<Section>;
}

function diffTable<T extends Category | Note | Section>(
  prevItems: Record<Id, T>,
  nextItems: Record<Id, T>,
): TableChanges<T> {
  const put: T[] = [];
  const remove: Id[] = [];

  for (const id in nextItems) {
    const next = nextItems[id];
    const prev = prevItems[id];

    if (next !== prev) {
      put.push(next);
    }
  }

  for (const id in prevItems) {
    if (!(id in nextItems)) {
      remove.push(id);
    }
  }

  return { put, remove };
}

export function diffData(previous: AppData, next: AppData): Changes {
  return {
    categories: diffTable(previous.categories, next.categories),
    notes: diffTable(previous.notes, next.notes),
    sections: diffTable(previous.sections, next.sections),
  };
}
