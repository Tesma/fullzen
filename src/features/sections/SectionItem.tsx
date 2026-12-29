import { memo, useState } from 'react';
import type { Section } from '../../types';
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
  onDelete: (section: Section) => void;
}

export const SectionItem = memo(function SectionItem({
  section,
  onDelete,
}: SectionProps) {
  const [editing, setEditing] = useState(false);
  const [currentContent, setContent] = useState(section.content);
  const dispatch = useDispatch();
  const { addToast } = useToast();

  const baseButtons = (
    <>
      <ButtonIcon
        icon={copyIcon}
        ariaLabel="Copy section content"
        onClick={async () => {
          const copied = await copyText(section.content);
          if (copied) {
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
        onClick={() => onDelete(section)}
      />
    </>
  );

  const editButtons = (
    <>
      <ButtonIcon
        icon={applyIcon}
        ariaLabel="Apply edit"
        onClick={() => {
          const content = currentContent.trim();
          if (content.length < 1) {
            addToast('A section cannot be empty', 'error');
            return;
          }
          dispatch({
            type: 'section/update',
            payload: {
              id: section.id,
              content: content,
              now: Date.now(),
            },
          });

          setEditing(false);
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
    <article className={style.box}>
      {editing ? (
        <textarea
          value={currentContent}
          onChange={(e) => setContent(e.target.value)}
          aria-label="Edit section content"
          className={style.contentEdit}
          autoFocus
        />
      ) : (
        <p className={style.content}>{section.content}</p>
      )}
      <span className={style.buttons}>
        {editing ? editButtons : baseButtons}
        <time
          dateTime={new Date(section.createdAt).toISOString()}
          className={style.date}
        >
          {formatter.format(section.createdAt)}
        </time>
      </span>
    </article>
  );
});
