import type { Id, Note } from '../../types';
import { Thumbnail } from './Thumbnail';
import style from './NoteItem.module.css';
import { formatter } from '../../lib/date';
import { ButtonIcon } from '../../components/ButtonIcon/ButtonIcon';
import deleteIcon from '../../assets/icons/delete.svg?react';

interface NoteItemProps {
  note: Note;
  onOpen: (id: Id) => void;
  onDelete: (id: Id) => void;
}

export function NoteItem({ note, onOpen, onDelete }: NoteItemProps) {
  return (
    <>
      <div className={style.item} onClick={() => onOpen(note.id)}>
        <Thumbnail url={note.thumbnailUrl} />
        <div className={style.text}>
          <span className={style.title}>{note.title}</span>
          <span className={style.lowerText}>
            <span className={style.buttons}>
              <ButtonIcon
                icon={deleteIcon}
                isBad={true}
                stopPropagation={true}
                onClick={() => onDelete(note.id)}
                className={style.noteButton}
                ariaLabel={`Delete note ${note.title}`}
              />
            </span>
            <span>{`Last update ${formatter.format(note.updatedAt)}`}</span>
          </span>
        </div>
      </div>
    </>
  );
}
