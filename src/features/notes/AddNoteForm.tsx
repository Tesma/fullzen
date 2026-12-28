import type { SyntheticEvent } from 'react';
import { useDispatch } from '../../store/hooks';
import type { Id } from '../../types';
import style from './AddNoteForm.module.css';

interface AddNoteFormProps {
  categoryId: Id;
}

export function AddNoteForm({ categoryId }: AddNoteFormProps) {
  const dispatch = useDispatch();

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawTitle = formData.get('title');
    const rawThumbnail = formData.get('thumbnail');

    if (typeof rawTitle !== 'string' || typeof rawThumbnail !== 'string') {
      return;
    }
    const title = rawTitle.trim();
    const thumbnail = rawThumbnail.trim();

    if (title.length < 1) {
      return;
    }

    dispatch({
      type: 'note/add',
      payload: {
        id: crypto.randomUUID(),
        thumbnailUrl: thumbnail.length > 0 ? thumbnail : null,
        title,
        now: Date.now(),
        categoryId,
      },
    });

    form.reset();
  }

  return (
    <div className={style.addNote}>
      <form onSubmit={handleSubmit} className={style.noteForm}>
        <input
          id="title"
          name="title"
          required
          className={style.inputTop}
          placeholder="Note Title"
        />
        <input
          type="url"
          id="thumbnail"
          name="thumbnail"
          placeholder="Note Thumbnail: https://example.com/image.png"
        />
        <button type="submit">Create Note</button>
      </form>
    </div>
  );
}
