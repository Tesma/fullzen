//import { useData, useDispatch } from './store/hooks';

import { Dashboard } from './features/categories/Dashboard';
import { CategoryView } from './features/notes/CategoryView';
import { useNav } from './navigation/navHooks';

export default function App() {
  const { activeCategoryId } = useNav();

  return (
    <main>
      {activeCategoryId === null ? (
        <Dashboard />
      ) : (
        <CategoryView categoryId={activeCategoryId} />
      )}
    </main>
  );
}
