import { useNavDispatch } from '../../navigation/navHooks';
import { useDispatch } from '../../store/hooks';
import type { Category } from '../../types';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
  onOpen: (id: string) => void;
}

export function CategoryCard({ category, onOpen }: CategoryCardProps) {
  const dispatch = useDispatch();
  const navDispatch = useNavDispatch();

  return (
    <span>
      <button
        className={styles.card}
        style={{ backgroundColor: category.color }}
        onClick={() => onOpen(category.id)}
      >
        {category.name}
      </button>
      <button
        onClick={() => {
          dispatch({
            type: 'category/delete',
            payload: {
              id: category.id,
            },
          });
          navDispatch({
            type: 'nav/closeCategory',
            payload: {
              id: category.id,
            },
          });
        }}
      />
    </span>
  );
}
