import type { Id } from '../types';

export default function nextActiveAfterClose(
  current: Id,
  tabs: Id[],
): Id | null {
  const currentIndex = tabs.findIndex((tabId) => tabId === current);

  if (currentIndex === -1 || tabs.length <= 1) return null;

  return tabs[currentIndex - 1] ?? tabs[currentIndex + 1] ?? null;
}
