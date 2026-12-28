import { useData } from '../../store/hooks';
import type { Id } from '../../types';
import { AddNoteForm } from './AddNoteForm';
import { NoteList } from './NoteList';
import style from './CategoryView.module.css';

interface CategoryViewProps {
  categoryId: Id;
}

export function CategoryView({ categoryId }: CategoryViewProps) {
  const { categories } = useData();
  const category = categories[categoryId];

  return (
    <>
      <div className={style.categoryView}>
        <h1>{category.name}</h1>
        <NoteList categoryId={categoryId} />
      </div>
      <AddNoteForm categoryId={categoryId} />
    </>
  );
}
