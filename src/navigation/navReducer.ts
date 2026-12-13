import type { Id } from '../types';
import nextActiveAfterClose from './nextActiveAfterClose';

export interface NavState {
  activeCategoryIds: Id[];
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
  activeCategoryIds: [],
  activeCategoryId: null,
  openNoteIds: {},
  activeNoteIds: {},
};

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'nav/openCategory': {
      const { id } = action.payload;
      if (state.activeCategoryId === id) return state;
      const activeCategoryIds = [...state.activeCategoryIds];
      const exists = state.activeCategoryIds.includes(id);
      if (!exists) {
        activeCategoryIds.push(id);
      }

      return {
        ...state,
        activeCategoryId: id,
        activeCategoryIds,
        openNoteIds: {
          ...state.openNoteIds,
          [id]:
            state.openNoteIds[id] === undefined ? [] : state.openNoteIds[id],
        },
        activeNoteIds: {
          ...state.activeNoteIds,
          [id]:
            state.activeNoteIds[id] === undefined
              ? null
              : state.activeNoteIds[id],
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
      const { [id]: _removed, ...rest } = state.openNoteIds;

      return {
        ...state,
        activeCategoryId:
          state.activeCategoryId === id
            ? nextActiveAfterClose(id, state.activeCategoryIds)
            : state.activeCategoryId,
        activeCategoryIds: [...state.activeCategoryIds].filter(
          (categoryId) => categoryId !== id,
        ),
        openNoteIds: rest,
      };
    }

    case 'nav/openNote': {
      const { id, categoryId } = action.payload;
      const openState = state.activeCategoryIds.includes(categoryId)
        ? structuredClone(state)
        : navReducer(state, {
            type: 'nav/openCategory',
            payload: { id: categoryId },
          });
      if (openState.activeCategoryId !== categoryId) {
        return state;
      }
      if (!openState.openNoteIds[categoryId].includes(id)) {
        openState.openNoteIds[categoryId].push(id);
      }
      openState.activeNoteIds[categoryId] = id;

      return openState;
    }

    case 'nav/closeNote': {
      const { categoryId, id } = action.payload;

      return {
        ...state,
        activeNoteIds: {
          ...state.activeNoteIds,
          [categoryId]:
            state.activeNoteIds[categoryId] === id
              ? nextActiveAfterClose(id, state.openNoteIds[categoryId])
              : state.activeNoteIds[categoryId],
        },
        openNoteIds: {
          ...state.openNoteIds,
          [categoryId]: [...state.openNoteIds[categoryId]].filter(
            (noteId) => noteId !== id,
          ),
        },
      };
    }

    case 'nav/showNoteList': {
      const { categoryId } = action.payload;
      const openState = state.activeCategoryIds.includes(categoryId)
        ? state
        : navReducer(state, {
            type: 'nav/openCategory',
            payload: { id: categoryId },
          });

      if (!openState.activeCategoryIds.includes(categoryId)) return state;

      return {
        ...openState,
        activeCategoryId: categoryId,
        activeNoteIds: {
          [categoryId]: null,
        },
      };
    }

    default:
      return state;
  }
}
