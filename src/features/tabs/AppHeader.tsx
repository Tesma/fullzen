import { useNav, useNavDispatch } from '../../navigation/navHooks';
import { useData } from '../../store/hooks';
import homeIcon from '../../../public/favicon.svg';
import { TabBar, type Tab } from './TabBar';

export default function AppHeader() {
  const { categories, notes } = useData();
  const { openCategoryIds, activeCategoryId, activeNoteIds, openNoteIds } =
    useNav();
  const navDispatch = useNavDispatch();

  const categoriesTabs: Tab[] = openCategoryIds
    .map((id) => categories[id])
    .map((category) => ({
      id: category.id,
      label: category.name,
      closable: true,
    }));
  const noteTabs: Tab[] =
    activeCategoryId === null
      ? []
      : openNoteIds[activeCategoryId]
          .map((id) => notes[id])
          .map((note) => ({
            id: note.id,
            label: note.title,
            closable: true,
          }));

  if (noteTabs.length > 0) {
    noteTabs.unshift({ id: null, label: 'Note List', closable: false });
  }

  return (
    <span>
      <button onClick={() => navDispatch({ type: 'nav/goHome' })}>
        <img src={homeIcon} alt="Home" />
      </button>

      {categoriesTabs.length > 0 && (
        <TabBar
          label="Categories"
          activeId={activeCategoryId}
          tabs={categoriesTabs}
          onClose={(id) =>
            navDispatch({ type: 'nav/closeCategory', payload: { id } })
          }
          onSelect={(id) =>
            id ? navDispatch({ type: 'nav/openCategory', payload: { id } }) : {}
          }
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
            id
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
    </span>
  );
}
