import { Dashboard } from './features/categories/Dashboard';
import { CategoryView } from './features/notes/CategoryView';
import { NoteView } from './features/sections/NoteView';
import AppHeader from './features/tabs/AppHeader';
import { useNav } from './navigation/navHooks';

export default function App() {
  const { activeCategoryId, activeNoteIds } = useNav();
  const activeNoteId =
    activeCategoryId === null
      ? null
      : (activeNoteIds[activeCategoryId] ?? null);

  return (
    <>
      <AppHeader />
      <main>
        {activeCategoryId === null ? (
          <Dashboard />
        ) : activeNoteId === null ? (
          <CategoryView key={activeCategoryId} categoryId={activeCategoryId} />
        ) : (
          <NoteView
            key={activeNoteId}
            noteId={activeNoteId}
            categoryId={activeCategoryId}
          />
        )}
      </main>
    </>
  );
}
