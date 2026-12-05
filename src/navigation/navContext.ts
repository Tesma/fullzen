import { createContext } from 'react';
import type { Dispatch } from 'react';
import type { NavAction, NavState } from './navReducer';

export const NavContext = createContext<NavState | null>(null);
export const NavDispatchContext = createContext<Dispatch<NavAction> | null>(
  null,
);
