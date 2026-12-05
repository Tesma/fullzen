import { useState } from 'react';
import { useData } from '../../store/hooks';
import { CategoryCard } from './CategoryCard';
import styles from './CategoryCard.module.css';
import { useNavDispatch } from '../../navigation/navHooks';

export function CategoryGrid() {
  const { categories } = useData();
  const [query, setQuery] = useState('');
  const navDispatch = useNavDispatch();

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
            <CategoryCard
              category={category}
              onOpen={(id) =>
                navDispatch({ type: 'nav/openCategory', payload: { id } })
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
