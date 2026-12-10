import { useState } from 'react';
import type { Id, Section } from '../../types';
import { formatter } from '../../lib/date';
import style from './SectionItem.module.css';
import { ButtonIcon } from '../../components/ButtonIcon/ButtonIcon';
import { useDispatch } from '../../store/hooks';
import { copyText } from '../../lib/clipboard/clipboard';

import copyIcon from '../../assets/icons/copy.svg?react';
import editIcon from '../../assets/icons/edit.svg?react';
import deleteIcon from '../../assets/icons/delete.svg?react';
import applyIcon from '../../assets/icons/apply.svg?react';
import closeIcon from '../../assets/icons/close.svg?react';
import useToast from '../../components/toast/useToast';

interface SectionProps {
  section: Section;
  onDelete: (id: Id) => void;
}

export function SectionItem({ section, onDelete }: SectionProps) {
  const [editing, setEditing] = useState(false);
  const [currentContent, setContent] = useState(section.content);
  const dispatch = useDispatch();
  const { addToast, removeToast } = useToast();

  const baseButtons = (
    <>
      <ButtonIcon
        icon={copyIcon}
        ariaLabel="Copy section content"
        onClick={async () => {
          const waitToast = addToast('Copying text...', 'info');
          const copied = await copyText(section.content);
          if (copied) {
            removeToast(waitToast);
            addToast('Section text copied!', 'success', 3000);
            return;
          }

          addToast('Unable to copy section text', 'error');
        }}
      />
      <ButtonIcon
        icon={editIcon}
        ariaLabel="Edit section content"
        onClick={() => {
          setEditing(true);
          setContent(section.content);
        }}
      />
      <ButtonIcon
        icon={deleteIcon}
        ariaLabel="Delete section"
        isBad={true}
        onClick={() => onDelete(section.id)}
      />
    </>
  );

  const editButtons = (
    <>
      <ButtonIcon
        icon={applyIcon}
        ariaLabel="Apply edit"
        onClick={() => {
          setEditing(false);
          const content = currentContent.trim();
          if (content.length < 1) return;
          dispatch({
            type: 'section/update',
            payload: {
              id: section.id,
              content: currentContent,
              now: Date.now(),
            },
          });
        }}
      />
      <ButtonIcon
        icon={closeIcon}
        ariaLabel="Cancel edit"
        isBad={true}
        onClick={() => {
          setEditing(false);
          setContent(section.content);
        }}
      />
    </>
  );

  return (
    <article aria-label="Section" className={style.box}>
      {editing ? (
        <textarea
          value={currentContent}
          onChange={(e) => setContent(e.target.value)}
          aria-label="Edit section content"
          className={style.contentEdit}
          autoFocus={true}
        />
      ) : (
        <p className={style.content}>{section.content}</p>
      )}
      <span className={style.buttons}>
        {editing ? editButtons : baseButtons}
        <span aria-label="Section date" className={style.date}>
          {formatter.format(section.createdAt)}
        </span>
      </span>
    </article>
  );
}
