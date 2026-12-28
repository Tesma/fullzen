import type { Category, Id } from '../../types';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
  onOpen: (id: Id) => void;
  onDelete: (id: Id) => void;
}

export function CategoryCard({
  category,
  onOpen,
  onDelete,
}: CategoryCardProps) {
  return (
    <div>
      <button
        className={styles.card}
        style={{ backgroundColor: category.color }}
        onClick={() => onOpen(category.id)}
      >
        {category.name}
      </button>
      <button
        onClick={() => {
          onDelete(category.id);
        }}
      />
    </div>
  );
}
