import { useReducer } from 'react';
import type { ReactNode } from 'react';
import { navReducer, initialNav } from './navReducer';
import { NavContext, NavDispatchContext } from './navContext';

export function NavProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(navReducer, initialNav);

  return (
    <NavContext.Provider value={state}>
      <NavDispatchContext.Provider value={dispatch}>
        {children}
      </NavDispatchContext.Provider>
    </NavContext.Provider>
  );
}
