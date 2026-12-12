//import { useData, useDispatch } from './store/hooks';

import { Dashboard } from './features/categories/Dashboard';
import { CategoryView } from './features/notes/CategoryView';
import { NoteView } from './features/sections/NoteView';
import { useNav } from './navigation/navHooks';

export default function App() {
  const { activeCategoryId, activeNoteId } = useNav();

  return (
    <main>
      {activeCategoryId === null ? (
        <Dashboard />
      ) : activeNoteId === null ? (
        <CategoryView categoryId={activeCategoryId} />
      ) : (
        <NoteView noteId={activeNoteId} />
      )}
    </main>
  );
}
