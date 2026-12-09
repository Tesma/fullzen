import { describe, expect, it } from 'vitest';
import { buildNoteText } from './clipboard';
import type { Section } from '../../types';

const sections: Section[] = [
  { id: 's2', noteId: 'n1', content: 'Second', createdAt: 20, updatedAt: 20 },
  { id: 's1', noteId: 'n1', content: 'First', createdAt: 10, updatedAt: 10 },
];

describe('buildNoteText', () => {
  it('builds a text with the content of notes sections', () => {
    // Act: run the code under test
    const result = buildNoteText(sections);

    // Assert: check the outcome
    expect(result).toEqual('First\nSecond');
  });

  it('returns an empty string for an empty array', () => {
    const array: Section[] = [];

    expect(buildNoteText(array)).toBe('');
  });
});
