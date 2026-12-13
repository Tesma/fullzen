import { useNavDispatch } from '../../navigation/navHooks';
import { useData } from '../../store/hooks';
import type { Id } from '../../types';
import { NoteItem } from './NoteItem';

export function NoteList({ categoryId }: { categoryId: Id }) {
  const { notes } = useData();
  const navDispatch = useNavDispatch();

  const categoryNotes = Object.values(notes)
    .filter((note) => note.categoryId === categoryId)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <ul>
      {categoryNotes.map((note) => (
        <li key={note.id}>
          <NoteItem
            note={note}
            onOpen={(id) => {
              navDispatch({
                type: 'nav/openNote',
                payload: { categoryId, id },
              });
            }}
          />
        </li>
      ))}
    </ul>
  );
}
