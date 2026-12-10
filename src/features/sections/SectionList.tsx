import { ButtonIcon } from '../../components/ButtonIcon/ButtonIcon';
import { useData, useDispatch } from '../../store/hooks';
import type { Id } from '../../types';
import { SectionItem } from './SectionItem';
import style from './SectionList.module.css';
import copyIcon from '../../assets/icons/copy.svg?react';
import { buildNoteText, copyText } from '../../lib/clipboard/clipboard';
import useToast from '../../components/toast/useToast';

export function SectionList({ noteId }: { noteId: Id }) {
  const { sections } = useData();
  const noteSections = Object.values(sections)
    .filter((section) => section.noteId === noteId)
    .sort((a, b) => b.createdAt - a.createdAt);

  const dispatch = useDispatch();
  const { addToast, removeToast } = useToast();

  return (
    <>
      <ButtonIcon
        icon={copyIcon}
        ariaLabel="Copies all the note sections"
        onClick={async () => {
          const content = buildNoteText(noteSections).trim();
          if (content.length < 1) {
            addToast('A section cannot be empty', 'error');
            return;
          }

          const copied = await copyText(content);
          if (copied) {
            addToast('Note copied!', 'success');
            return;
          }

          addToast('Failed to copy note', 'error');
        }}
      />
      <ul className={style.list}>
        {noteSections.map((section, index) => (
          <li key={section.id}>
            <SectionItem
              section={section}
              index={index}
              onDelete={() => {
                dispatch({
                  type: 'section/delete',
                  payload: {
                    id: section.id,
                  },
                });
                const toastId = addToast(
                  <>
                    <span>
                      Section deleted.{' '}
                      <button
                        onClick={() => {
                          dispatch({
                            type: 'section/restore',
                            payload: {
                              section,
                            },
                          });
                          removeToast(toastId);
                        }}
                      >
                        Click here to restore.
                      </button>
                    </span>
                  </>,
                  'warning',
                  6000,
                );
              }}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
