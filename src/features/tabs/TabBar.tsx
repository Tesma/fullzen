import type { Id } from '../../types';

export interface Tab {
  id: Id | null;
  label: string;
  closable: boolean;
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
    <nav aria-label={label}>
      {tabs.map((tab) => (
        <span>
          <button
            onClick={() => onSelect(tab.id)}
            aria-current={tab.id === activeId ? 'page' : undefined}
          >
            {tab.label}
          </button>
          {tab.id !== null && (
            <button
              aria-label={`Close ${tab.label}`}
              onClick={() => onClose(tab.id!)}
            />
          )}
        </span>
      ))}
    </nav>
  );
}
