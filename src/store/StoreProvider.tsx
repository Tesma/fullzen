import { useReducer } from 'react';
import type { ReactNode } from 'react';
import { reducer, initialData } from './reducer';
import { DataContext, DispatchContext } from './context';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialData);

  return (
    <DataContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </DataContext.Provider>
  );
}
