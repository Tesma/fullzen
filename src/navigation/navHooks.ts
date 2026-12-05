import { useContext } from 'react';
import type { Dispatch } from 'react';
import type { NavAction, NavState } from './navReducer';
import { NavContext, NavDispatchContext } from './navContext';

export function useNav(): NavState {
  const nav = useContext(NavContext);
  if (nav === null) {
    throw new Error('useNav must be used inside <NavProvider>');
  }

  return nav;
}

export function useNavDispatch(): Dispatch<NavAction> {
  const dispatch = useContext(NavDispatchContext);
  if (dispatch === null) {
    throw new Error('useNavDispatch must be used inside <NavProvider>');
  }

  return dispatch;
}
