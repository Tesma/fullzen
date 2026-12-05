import { useState } from 'react';
import { useData } from '../../store/hooks';
import { CategoryCard } from './CategoryCard';
import styles from './CategoryCard.module.css';

export function CategoryGrid() {
  const { categories } = useData();
  const [query, setQuery] = useState('');

  const visible = Object.values(categories).filter((category) =>
    category.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section>
      <input
        type="search"
        aria-label="Search categories"
        placeholder="Search categories"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <ul className={styles.grid}>
        {visible.map((category) => (
          <li key={category.id}>
            <CategoryCard category={category} onOpen={() => {}} />
          </li>
        ))}
      </ul>
    </section>
  );
}
