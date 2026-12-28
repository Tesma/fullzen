import type { Action } from './actions';
import type { AppData } from '../types';

export const initialData: AppData = {
  categories: {},
  notes: {},
  sections: {},
};

export function reducer(state: AppData, action: Action): AppData {
  switch (action.type) {
    // Categories
    case 'category/add': {
      const { id, name, color, now } = action.payload;
      return {
        ...state,
        categories: {
          ...state.categories,
          [id]: { id, name, color, createdAt: now, updatedAt: now },
        },
      };
    }

    case 'category/update': {
      const { id, name, color, now } = action.payload;
      const existing = state.categories[id];

      if (!existing) {
        return state;
      }

      return {
        ...state,
        categories: {
          ...state.categories,
          [id]: {
            ...existing,
            name: name ?? existing.name,
            color: color ?? existing.color,
            updatedAt: now,
          },
        },
      };
    }

    case 'category/delete': {
      const { id } = action.payload;

      if (!state.categories[id]) {
        return state;
      }

      // get the notes ids
      const removedNoteIds = new Set(
        Object.entries(state.notes)
          .filter(([, note]) => note.categoryId === id)
          .map(([noteid]) => noteid),
      );

      // removes every section with any of removedNoteIds
      const remainingSections = Object.fromEntries(
        Object.entries(state.sections).filter(
          ([, section]) => !removedNoteIds.has(section.noteId),
        ),
      );

      // removes the notes
      const remainingNotes = Object.fromEntries(
        Object.entries(state.notes).filter(
          ([noteid]) => !removedNoteIds.has(noteid),
        ),
      );

      // removes the category
      const { [id]: _removed, ...remainingCategories } = state.categories;

      return {
        ...state,
        categories: remainingCategories,
        notes: remainingNotes,
        sections: remainingSections,
      };
    }

    case 'category/restore': {
      const { id, data } = action.payload;

      if (state.categories[id]) {
        return state;
      } //category already exists, ignore

      return {
        ...state,
        categories: {
          ...state.categories,
          ...data.categories,
        },
        notes: {
          ...state.notes,
          ...data.notes,
        },
        sections: {
          ...state.sections,
          ...data.sections,
        },
      };
    }

    // Notes
    case 'note/add': {
      const { id, categoryId, title, thumbnailUrl, now } = action.payload;
      return {
        ...state,
        notes: {
          ...state.notes,
          [id]: {
            id,
            categoryId,
            title,
            thumbnailUrl: thumbnailUrl ?? undefined,
            createdAt: now,
            updatedAt: now,
          },
        },
      };
    }

    case 'note/update': {
      const { id, title, thumbnailUrl, now } = action.payload;
      const existing = state.notes[id];
      if (!existing) {
        return state;
      }

      let nextThumbnail = existing.thumbnailUrl;
      if (thumbnailUrl === null) {
        nextThumbnail = undefined;
      } else if (thumbnailUrl !== undefined) {
        nextThumbnail = thumbnailUrl;
      }

      return {
        ...state,
        notes: {
          ...state.notes,
          [id]: {
            ...existing,
            title: title ?? existing.title,
            thumbnailUrl: nextThumbnail,
            updatedAt: now,
          },
        },
      };
    }

    case 'note/delete': {
      const { id } = action.payload;

      if (!state.notes[id]) {
        return state;
      }

      const remainingSections = Object.fromEntries(
        Object.entries(state.sections).filter(
          ([, section]) => section.noteId !== id,
        ),
      );
      const { [id]: _removed, ...remainingNotes } = state.notes;

      return {
        ...state,
        notes: remainingNotes,
        sections: remainingSections,
      };
    }

    case 'note/restore': {
      const { id, data } = action.payload;
      const note = data.notes[id];

      if (!note || state.notes[id] || !state.categories[note.categoryId]) {
        return state;
      }

      return {
        ...state,
        notes: {
          ...state.notes,
          ...data.notes,
        },
        sections: {
          ...state.sections,
          ...data.sections,
        },
      };
    }

    // Sections
    case 'section/add': {
      const { id, noteId, content, now } = action.payload;
      return {
        ...state,
        sections: {
          ...state.sections,
          [id]: { id, noteId, content, createdAt: now, updatedAt: now },
        },
      };
    }

    case 'section/update': {
      const { id, content, now } = action.payload;
      const existing = state.sections[id];

      if (!existing) {
        return state;
      }

      return {
        ...state,
        sections: {
          ...state.sections,
          [id]: {
            ...existing,
            content,
            updatedAt: now,
          },
        },
      };
    }

    case 'section/delete': {
      const { id } = action.payload;
      if (!state.sections[id]) {
        return state;
      }

      const { [id]: _removed, ...rest } = state.sections;
      return { ...state, sections: rest };
    }

    case 'section/restore': {
      const { section } = action.payload;
      if (!state.sections[section.id] && state.notes[section.noteId]) {
        return {
          ...state,
          sections: {
            ...state.sections,
            [section.id]: section,
          },
        };
      }

      return state;
    }

    default:
      return state;
  }
}
