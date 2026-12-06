import type { Id, Note } from '../../types';
import { Thumbnail } from './Thumbnail';
import style from './NoteItem.module.css';

interface NoteItemProps {
  note: Note;
  onOpen: (id: Id) => void;
}

const formatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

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
