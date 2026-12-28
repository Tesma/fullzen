import { useState } from 'react';
import { useNavDispatch } from '../../navigation/navHooks';
import { useData, useDispatch } from '../../store/hooks';
import type { Id } from '../../types';
import { NoteItem } from './NoteItem';
import style from './NoteList.module.css';
import { ConfirmDialog } from '../../components/ConfirmDialog/ConfirmDialog';
import { snapshotNote } from '../../store/snapshots';
import useToast from '../../components/toast/useToast';

export function NoteList({ categoryId }: { categoryId: Id }) {
  const data = useData();
  const notes = data.notes;
  const [pendingDeleteId, setPendingDeleteId] = useState<Id | null>(null);
  const navDispatch = useNavDispatch();
  const dispatch = useDispatch();
  const { addToast, removeToast } = useToast();

  const categoryNotes = Object.values(notes)
    .filter((note) => note.categoryId === categoryId)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  function deleteNote(id: Id) {
    const snapshot = snapshotNote(data, id);
    dispatch({
      type: 'note/delete',
      payload: {
        id,
      },
    });
    if (snapshot !== null) {
      const toastId = addToast(
        <>
          <span>
            Note {snapshot.notes[id].title} deleted.{' '}
            <button
              onClick={() => {
                dispatch({
                  type: 'note/restore',
                  payload: {
                    id,
                    data: snapshot,
                  },
                });
                removeToast(toastId);
              }}
            >
              Click to restore
            </button>
          </span>
        </>,
        'warning',
        6000,
      );
    }
    navDispatch({
      type: 'nav/closeNote',
      payload: {
        id,
        categoryId,
      },
    });
  }

  return (
    <>
      <ConfirmDialog
        open={pendingDeleteId !== null}
        message={`Delete ${pendingDeleteId !== null ? notes[pendingDeleteId].title : ''}?`}
        cancelMsg="Cancel"
        confirmMsg="Delete"
        confirmType="bad"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId !== null) {
            deleteNote(pendingDeleteId);
          }
          setPendingDeleteId(null);
        }}
        description={`Deleting a note erases all of its sections; this action is reversible, but only for a limited period of time.`}
      />
      <ul className={style.noteList}>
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
              onDelete={(id) => {
                setPendingDeleteId(id);
              }}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
