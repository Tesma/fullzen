//import { useData, useDispatch } from './store/hooks';
import { CategoryGrid } from './features/categories/CategoryGrid';
import { AddCategoryForm } from './features/categories/AddCategoryForm';

export default function App() {
  //const data = useData();
  //const dispatch = useDispatch();

  return (
    <main>
      <AddCategoryForm />
      <CategoryGrid />
    </main>
  );
}
