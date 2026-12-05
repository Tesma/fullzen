import type { Id } from '../types';

export interface NavState {
  activeCategoryId: Id | null; //null = dashboard
}

export type NavAction =
  { type: 'nav/openCategory'; payload: { id: Id } } | { type: 'nav/goHome' };

export const initialNav: NavState = { activeCategoryId: null };

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'nav/openCategory': {
      return { ...state, activeCategoryId: action.payload.id };
    }

    case 'nav/goHome':
      return { ...state, activeCategoryId: null };
  }
}
