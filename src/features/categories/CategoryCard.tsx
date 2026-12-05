import type { Category } from '../../types';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
  onOpen: (id: string) => void;
}

export function CategoryCard({ category, onOpen }: CategoryCardProps) {
  return (
    <button
      className={styles.card}
      style={{ backgroundColor: category.color }}
      onClick={() => onOpen(category.id)}
    >
      {category.name}
    </button>
  );
}
