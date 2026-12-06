import { useNavDispatch } from '../../navigation/navHooks';
import { useData } from '../../store/hooks';
import type { Id } from '../../types';
import { AddNoteForm } from './AddNoteForm';
import { NoteList } from './NoteList';

interface CategoryViewProps {
  categoryId: Id;
}

export function CategoryView({ categoryId }: CategoryViewProps) {
  const { categories } = useData();
  const category = categories[categoryId];

  const navDispatch = useNavDispatch();

  const backButton = (
    <button onClick={() => navDispatch({ type: 'nav/goHome' })}>
      Return to Dashboard
    </button>
  );

  if (!category) {
    return (
      <>
        <h1>Category not found</h1>
        {backButton}
      </>
    );
  }

  return (
    <>
      {backButton}
      <h1>{category.name}</h1>
      <AddNoteForm categoryId={categoryId} />
      <NoteList categoryId={categoryId} />
    </>
  );
}
