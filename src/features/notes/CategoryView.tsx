import { useNavDispatch } from '../../navigation/navHooks';
import { useData } from '../../store/hooks';
import type { Id } from '../../types';

interface CategoryViewProps {
  categoryId: Id;
}

export function CategoryView({ categoryId }: CategoryViewProps) {
  const { categories } = useData();
  const category = categories[categoryId];

  const navDispatch = useNavDispatch();

  const backButton = (
    <button onClick={() => navDispatch({ type: 'nav/goHome' })}>
      Return to Dashboard
    </button>
  );

  if (!category) {
    return (
      <>
        <h1>Category not found</h1>
        {backButton}
      </>
    );
  }

  return (
    <>
      <title>{category.name}</title>
      <h1>{category.name}</h1>
      {backButton}
    </>
  );
}
