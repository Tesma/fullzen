import { useData } from '../../store/hooks';
import type { Id } from '../../types';
import { AddSectionForm } from './AddSectionForm';
import { SectionList } from './SectionList';
import style from './NoteView.module.css';
import { useNavDispatch } from '../../navigation/navHooks';

export function NoteView({
  noteId,
  categoryId,
}: {
  noteId: Id;
  categoryId: Id;
}) {
  const { notes } = useData();
  const note = notes[noteId];
  const dispatch = useNavDispatch();

  if (!note) {
    return (
      <>
        <h1>Note does not exist</h1>
      </>
    );
  }

  return (
    <div className={style.box}>
      <h1>{note.title}</h1>
      <button
        onClick={() => {
          dispatch({
            type: 'nav/closeNote',
            payload: { categoryId, id: noteId },
          });
        }}
      >
        Return
      </button>
      <AddSectionForm noteId={noteId} />
      <SectionList noteId={noteId} />
    </div>
  );
}
