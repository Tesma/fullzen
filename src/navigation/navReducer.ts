import type { Id } from '../types';
import nextActiveAfterClose from './nextActiveAfterClose';

export interface NavState {
  openCategoryIds: Id[];
  activeCategoryId: Id | null;
  openNoteIds: Record<Id, Id[]>;
  activeNoteIds: Record<Id, Id | null>;
}

export type NavAction =
  | { type: 'nav/openCategory'; payload: { id: Id } }
  | { type: 'nav/closeCategory'; payload: { id: Id } }
  | { type: 'nav/goHome' }
  | { type: 'nav/openNote'; payload: { categoryId: Id; id: Id } }
  | { type: 'nav/closeNote'; payload: { categoryId: Id; id: Id } }
  | { type: 'nav/showNoteList'; payload: { categoryId: Id } };

export const initialNav: NavState = {
  openCategoryIds: [],
  activeCategoryId: null,
  openNoteIds: {},
  activeNoteIds: {},
};

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'nav/openCategory': {
      const { id } = action.payload;
      const openCategoryIds = state.openCategoryIds.includes(id)
        ? state.openCategoryIds
        : [...state.openCategoryIds, id];

      return {
        ...state,
        activeCategoryId: id,
        openCategoryIds,
        openNoteIds: {
          ...state.openNoteIds,
          [id]: state.openNoteIds[id] ?? [],
        },
        activeNoteIds: {
          ...state.activeNoteIds,
          [id]: state.activeNoteIds[id] ?? null,
        },
      };
    }

    case 'nav/goHome': {
      return {
        ...state,
        activeCategoryId: null,
      };
    }

    case 'nav/closeCategory': {
      const { id } = action.payload;
      if (!state.openCategoryIds.includes(id)) return state;
      const { [id]: _removed, ...rest } = state.openNoteIds;
      const { [id]: _removedActiveNote, ...remainingActiveNotes } =
        state.activeNoteIds;

      return {
        ...state,
        activeCategoryId:
          state.activeCategoryId === id
            ? nextActiveAfterClose(id, state.openCategoryIds)
            : state.activeCategoryId,
        openCategoryIds: state.openCategoryIds.filter(
          (categoryId) => categoryId !== id,
        ),
        openNoteIds: rest,
        activeNoteIds: remainingActiveNotes,
      };
    }

    case 'nav/openNote': {
      const { id, categoryId } = action.payload;
      const base = navReducer(state, {
        type: 'nav/openCategory',
        payload: { id: categoryId },
      });
      const notes = base.openNoteIds[categoryId] ?? [];
      return {
        ...base,
        openNoteIds: {
          ...base.openNoteIds,
          [categoryId]: notes.includes(id) ? notes : [...notes, id],
        },
        activeNoteIds: { ...base.activeNoteIds, [categoryId]: id },
      };
    }

    case 'nav/closeNote': {
      const { categoryId, id } = action.payload;
      const notes = state.openNoteIds[categoryId] ?? [];
      if (!notes.includes(id)) return state;

      return {
        ...state,
        activeNoteIds: {
          ...state.activeNoteIds,
          [categoryId]:
            state.activeNoteIds[categoryId] === id
              ? nextActiveAfterClose(id, notes)
              : (state.activeNoteIds[categoryId] ?? null),
        },
        openNoteIds: {
          ...state.openNoteIds,
          [categoryId]: notes.filter((noteId) => noteId !== id),
        },
      };
    }

    case 'nav/showNoteList': {
      const { categoryId } = action.payload;
      const openState = state.openCategoryIds.includes(categoryId)
        ? state
        : navReducer(state, {
            type: 'nav/openCategory',
            payload: { id: categoryId },
          });

      if (!openState.openCategoryIds.includes(categoryId)) return state;

      return {
        ...openState,
        activeCategoryId: categoryId,
        activeNoteIds: {
          ...openState.activeNoteIds,
          [categoryId]: null,
        },
      };
    }

    default:
      return state;
  }
}
