import type { AppData, Id, Note, Section } from '../types';

export function snapshotCategory(data: AppData, id: Id): AppData | null {
  if (!data.categories[id]) {
    return null;
  }

  const categoryNotes = Object.values(data.notes).reduce(
    (acc, note) => {
      if (note.categoryId === id) {
        acc[note.id] = { ...note };
      }
      return acc;
    },
    {} as Record<Id, Note>,
  );
  const categorySections = Object.values(data.sections).reduce(
    (acc, section) => {
      if (Object.hasOwn(categoryNotes, section.noteId)) {
        acc[section.id] = { ...section };
      }
      return acc;
    },
    {} as Record<Id, Section>,
  );

  return {
    categories: {
      [id]: { ...data.categories[id] },
    },
    notes: categoryNotes,
    sections: categorySections,
  };
}

export function snapshotNote(data: AppData, id: Id): AppData | null {
  if (!data.notes[id]) {
    return null;
  }

  const categorySections = Object.values(data.sections).reduce(
    (acc, section) => {
      if (section.noteId === id) {
        acc[section.id] = { ...section };
      }
      return acc;
    },
    {} as Record<Id, Section>,
  );

  return {
    categories: {},
    notes: {
      [id]: { ...data.notes[id] },
    },
    sections: categorySections,
  };
}
