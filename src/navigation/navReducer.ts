import type { Id } from '../types';

export interface NavState {
  activeCategoryId: Id | null; //null = dashboard
  activeNoteId: Id | null;
}

export type NavAction =
  | { type: 'nav/openCategory'; payload: { id: Id } }
  | { type: 'nav/goHome' }
  | { type: 'nav/openNote'; payload: { id: Id } }
  | { type: 'nav/closeNote' };

export const initialNav: NavState = {
  activeCategoryId: null,
  activeNoteId: null,
};

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'nav/openCategory': {
      return {
        ...state,
        activeNoteId:
          action.payload.id === state.activeCategoryId
            ? state.activeNoteId
            : null,
        activeCategoryId: action.payload.id,
      };
    }

    case 'nav/goHome':
      return { ...state, activeCategoryId: null, activeNoteId: null };

    case 'nav/openNote': {
      return { ...state, activeNoteId: action.payload.id };
    }

    case 'nav/closeNote': {
      return { ...state, activeNoteId: null };
    }
  }
}
