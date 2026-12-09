import type { Section } from '../../types';

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function buildNoteText(sections: Section[]): string {
  return [...sections]
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((section) => section.content)
    .join('\n');
}
