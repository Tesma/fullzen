import type { Id, Note } from '../../types';
import { Thumbnail } from './Thumbnail';
import style from './NoteItem.module.css';
import { formatter } from '../../lib/date';

interface NoteItemProps {
  note: Note;
  onOpen: (id: Id) => void;
}

export function NoteItem({ note, onOpen }: NoteItemProps) {
  return (
    <button onClick={() => onOpen(note.id)} className={style.item}>
      <Thumbnail url={note.thumbnailUrl} />
      <span className={style.text}>
        <span className={style.title}>{note.title}</span>
        <span
          className={style.date}
        >{`Last update ${formatter.format(note.updatedAt)}`}</span>
      </span>
    </button>
  );
}
