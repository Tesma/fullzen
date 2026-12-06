import type { Id, Note } from '../../types';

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
    <button onClick={() => onOpen(note.id)}>
      <span>{note.title}</span>
      <span>{`Created at: ${formatter.format(note.createdAt)} | Last Update: ${formatter.format(note.updatedAt)}`}</span>
    </button>
  );
}
