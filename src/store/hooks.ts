import { useContext } from 'react';
import type { Dispatch } from 'react';
import type { Action } from './actions';
import type { AppData } from '../types';
import { DataContext, DispatchContext } from './context';

export function useData(): AppData {
  const data = useContext(DataContext);
  if (data === null) {
    throw new Error('useData must be used inside <StoreProvider>');
  }

  return data;
}

export function useDispatch(): Dispatch<Action> {
  const dispatch = useContext(DispatchContext);
  if (dispatch === null) {
    throw new Error('useDispatch must be used inside <StoreProvider>');
  }

  return dispatch;
}
