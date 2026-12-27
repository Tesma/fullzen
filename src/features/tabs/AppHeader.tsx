import { useNav, useNavDispatch } from '../../navigation/navHooks';
import { useData } from '../../store/hooks';
import homeIcon from '../../favicon.svg?react';
import { TabBar, type Tab } from './TabBar';
import { ButtonIcon } from '../../components/ButtonIcon/ButtonIcon';
import style from './AppHeader.module.css';

export default function AppHeader() {
  const { categories, notes } = useData();
  const { openCategoryIds, activeCategoryId, activeNoteIds, openNoteIds } =
    useNav();
  const navDispatch = useNavDispatch();

  const categoriesTabs: Tab[] = openCategoryIds.map((id) => ({
    id,
    label: categories[id]?.name ?? 'Deleted category',
    closable: true,
    color: categories[id]?.color,
  }));

  const openNotes: Tab[] = (openNoteIds[activeCategoryId ?? ''] ?? []).map(
    (id) => ({
      id,
      label: notes[id]?.title ?? 'Deleted note',
      closable: true,
    }),
  );

  const noteTabs: Tab[] = [
    { id: null, label: 'Notes', closable: false },
    ...openNotes,
  ];

  return (
    <header className={style.header}>
      <ButtonIcon
        className={style.homeButton}
        icon={homeIcon}
        onClick={() => {
          navDispatch({ type: 'nav/goHome' });
        }}
        ariaLabel="Go to categories"
      />

      <div className={style.tabs}>
        {categoriesTabs.length > 0 && (
          <TabBar
            label="Categories"
            activeId={activeCategoryId}
            tabs={categoriesTabs}
            onClose={(id) =>
              navDispatch({ type: 'nav/closeCategory', payload: { id } })
            }
            onSelect={(id) => {
              if (id == undefined) {
                return;
              }
              navDispatch({ type: 'nav/openCategory', payload: { id } });
            }}
          />
        )}
        {noteTabs.length > 0 && activeCategoryId !== null && (
          <TabBar
            label="Notes"
            activeId={activeNoteIds[activeCategoryId]}
            tabs={noteTabs}
            onClose={(id) =>
              navDispatch({
                type: 'nav/closeNote',
                payload: { categoryId: activeCategoryId, id },
              })
            }
            onSelect={(id) =>
              id !== null
                ? navDispatch({
                    type: 'nav/openNote',
                    payload: { categoryId: activeCategoryId, id },
                  })
                : navDispatch({
                    type: 'nav/showNoteList',
                    payload: { categoryId: activeCategoryId },
                  })
            }
          />
        )}
      </div>
    </header>
  );
}
