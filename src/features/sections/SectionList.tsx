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
  const { addToast } = useToast();

  return (
    <>
      <ButtonIcon
        icon={copyIcon}
        ariaLabel="copies all the note sections"
        onClick={() => copyText(buildNoteText(noteSections))}
      />
      <ul className={style.list}>
        {noteSections.map((section) => (
          <li key={section.id}>
            <SectionItem
              section={section}
              onDelete={(id) => {
                dispatch({
                  type: 'section/delete',
                  payload: {
                    id: id,
                  },
                });
                addToast('Section deleted', 'warning');
              }}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
