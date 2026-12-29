import { useEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { type AppData } from '../types';
import { loadData, saveChanges } from '../lib/db/db';
import { reducer } from './reducer';
import { diffData } from '../lib/db/diff';
import { DataContext, DispatchContext } from './context';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState<AppData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadData()
      .then((data) => {
        if (!cancelled) setLoaded(data);
      })
      .catch((error: unknown) => {
        console.error(error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) return <p role="alert">Could not load your notes.</p>;
  if (!loaded) return <p>Loading...</p>;
  return <Store data={loaded}>{children}</Store>;
}

function Store({ data, children }: { data: AppData; children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, data);
  const savedRef = useRef(data);

  useEffect(() => {
    const previous = savedRef.current;
    if (previous === state) return;
    savedRef.current = state;

    saveChanges(diffData(previous, state)).catch((error: unknown) => {
      console.error('Could not save', error);
    });
  }, [state]);

  return (
    <DataContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </DataContext.Provider>
  );
}
