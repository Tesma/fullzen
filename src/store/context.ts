import { createContext } from 'react';
import type { Dispatch } from 'react';
import type { Action } from './actions';
import type { AppData } from '../types';

export const DataContext = createContext<AppData | null>(null);
export const DispatchContext = createContext<Dispatch<Action> | null>(null);
