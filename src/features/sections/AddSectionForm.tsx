import type { SyntheticEvent } from 'react';
import { useDispatch } from '../../store/hooks';
import type { Id } from '../../types';

export function AddSectionForm({ noteId }: { noteId: Id }) {
  const dispatch = useDispatch();

  function submitHandler(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawContent = formData.get('sectionContent');

    if (typeof rawContent !== 'string') return;
    if (rawContent.trim().length < 1) return;
    const content = rawContent;

    dispatch({
      type: 'section/add',
      payload: {
        id: crypto.randomUUID(),
        noteId,
        content,
        now: Date.now(),
      },
    });

    form.reset();
  }

  return (
    <form onSubmit={submitHandler}>
      <label htmlFor="sectionContent"></label>
      <textarea name="sectionContent" required></textarea>
      <button type="submit">Create section</button>
    </form>
  );
}
