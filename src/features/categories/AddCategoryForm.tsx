import type { FormEvent } from 'react';
import { useDispatch } from '../../store/hooks';
import styles from './AddCategoryForm.module.css';

const inputColors = [
  '#000000',
  '#a02020',
  '#2784b9',
  '#94cc2b',
  '#ff9100',
  '#9800fd',
];

export function AddCategoryForm() {
  const dispatch = useDispatch();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const rawName = formData.get('category-name');
    const color = formData.get('category-color');

    if (typeof rawName !== 'string' || typeof color !== 'string') return;
    if (rawName.length < 1) return;

    const name = rawName.trim();

    dispatch({
      type: 'category/add',
      payload: {
        id: crypto.randomUUID(),
        name,
        color,
        now: Date.now(),
      },
    });

    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="category-name">Category name</label>
      <input
        name="category-name"
        id="category-name"
        placeholder="Category name"
        maxLength={50}
        required
      />
      <fieldset className={styles.colors}>
        <legend>Category color</legend>
        {inputColors.map((inputColor, index) => (
          <label key={inputColor} className={styles.swatchLabel}>
            <input
              type="radio"
              name="category-color"
              value={inputColor}
              defaultChecked={index === 0}
              aria-label={`Color ${inputColor}`}
              className={styles.radio}
            />
            <span
              className={styles.swatch}
              style={{ backgroundColor: inputColor }}
            />
          </label>
        ))}
      </fieldset>
      {/*       <select name="category-color" id="category-color">
        {inputColors.map((inputColor) => (
          <option
            key={inputColor}
            style={{ color: inputColor }}
            value={inputColor}
          >
            {inputColor}
          </option>
        ))}
      </select> */}
      <button type="submit">Add Category</button>
    </form>
  );
}
