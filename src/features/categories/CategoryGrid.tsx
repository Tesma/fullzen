import { useState } from 'react';
import { useData, useDispatch } from '../../store/hooks';
import { CategoryCard } from './CategoryCard';
import styles from './CategoryCard.module.css';
import { useNavDispatch } from '../../navigation/navHooks';
import { type Id } from '../../types';
import { snapshotCategory } from '../../store/snapshots';
import useToast from '../../components/toast/useToast';
import { ConfirmDialog } from '../../components/ConfirmDialog/ConfirmDialog';

export function CategoryGrid() {
  const data = useData();
  const categories = data.categories;
  const [query, setQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<Id | null>(null);
  const navDispatch = useNavDispatch();
  const dispatch = useDispatch();
  const { addToast, removeToast } = useToast();

  function deleteCategory(id: Id) {
    const snapshot = snapshotCategory(data, id);
    dispatch({
      type: 'category/delete',
      payload: {
        id,
      },
    });
    if (snapshot !== null) {
      const toastId = addToast(
        <>
          <span>
            Category {snapshot.categories[id].name} deleted.{' '}
            <button
              onClick={() => {
                dispatch({
                  type: 'category/restore',
                  payload: {
                    id: id,
                    data: snapshot,
                  },
                });
                removeToast(toastId);
              }}
            >
              Click to restore
            </button>
          </span>
        </>,
        'warning',
        6000,
      );
    }
    navDispatch({
      type: 'nav/closeCategory',
      payload: {
        id,
      },
    });
  }

  const visible = Object.values(categories)
    .filter((category) =>
      category.name.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => a.createdAt - b.createdAt);

  return (
    <section>
      <input
        type="search"
        aria-label="Search categories"
        placeholder="Search categories"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <ConfirmDialog
        message={`Delete ${pendingDeleteId !== null ? categories[pendingDeleteId].name : ''}?`}
        open={pendingDeleteId !== null}
        confirmMsg="Delete"
        confirmType="bad"
        cancelMsg="Cancel"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId !== null) {
            deleteCategory(pendingDeleteId);
          }
          setPendingDeleteId(null);
        }}
        description={`Deleting a category removes its information, such as notes and the sections within those notes; this action is reversible, but only for a limited period of time.`}
      />

      <ul className={styles.grid}>
        {visible.map((category) => (
          <li key={category.id}>
            <CategoryCard
              category={category}
              onOpen={(id) =>
                navDispatch({ type: 'nav/openCategory', payload: { id } })
              }
              onDelete={(id) => {
                setPendingDeleteId(id);
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
