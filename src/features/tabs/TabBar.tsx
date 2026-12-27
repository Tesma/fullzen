import type { Id } from '../../types';
import style from './TabBar.module.css';

export interface Tab {
  id: Id | null;
  label: string;
  closable: boolean;
  color?: string | undefined;
}
interface TabBarProps {
  label: string;
  tabs: Tab[];
  activeId: Id | null;
  onSelect: (id: Id | null) => void;
  onClose: (id: Id) => void;
}

export function TabBar({
  label,
  tabs,
  activeId,
  onSelect,
  onClose,
}: TabBarProps) {
  return (
    <nav aria-label={label} className={style.navigation}>
      {tabs.map((tab) => (
        <span key={tab.id ?? 'notes'} className={style.tab}>
          <button
            onClick={() => onSelect(tab.id)}
            className={style.openButton}
            aria-current={tab.id === activeId ? 'page' : undefined}
          >
            {tab.color !== undefined && (
              <span aria-hidden={true} style={{ color: tab.color }}>
                &#9679;
              </span>
            )}
            {tab.label}
          </button>
          {tab.id !== null && tab.closable && (
            <button
              aria-label={`Close ${tab.label}`}
              onClick={() => {
                if (tab.id === null) {
                  return;
                }
                onClose(tab.id);
              }}
              className={style.close}
            >
              &times;
            </button>
          )}
        </span>
      ))}
    </nav>
  );
}
