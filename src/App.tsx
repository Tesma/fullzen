//import { useData, useDispatch } from './store/hooks';

import { Dashboard } from './features/categories/Dashboard';
import { CategoryView } from './features/notes/CategoryView';
import { NoteView } from './features/sections/NoteView';
import { useNav } from './navigation/navHooks';

export default function App() {
  const { activeCategoryId, activeNoteIds } = useNav();

  return (
    <main>
      {activeCategoryId === null ? (
        <Dashboard />
      ) : activeNoteIds[activeCategoryId] === null ? (
        <CategoryView categoryId={activeCategoryId} />
      ) : (
        <NoteView
          noteId={activeNoteIds[activeCategoryId]}
          categoryId={activeCategoryId}
        />
      )}
    </main>
  );
}
