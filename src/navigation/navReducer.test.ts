import { describe, it, expect } from 'vitest';
import { navReducer, initialNav, type NavState } from './navReducer';

const baseState: NavState = {
  activeCategoryId: 'c2',
  activeNoteId: 'n1',
};

describe('nav/openCategory', () => {
  it('opens a category from the dashboard', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openCategory',
      payload: { id: 'c1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(initialNav, action);

    // Assert: check the outcome
    expect(result).toEqual({
      activeCategoryId: 'c1',
      activeNoteId: null,
    });
  });

  it('replaces the active category when another one is opened', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openCategory',
      payload: { id: 'c1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toEqual({
      activeCategoryId: 'c1',
      activeNoteId: null,
    });
  });
});

describe('nav/goHome', () => {
  it('returns to the dashboard', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/goHome',
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    expect(result).toEqual({ activeCategoryId: null, activeNoteId: null });
  });
});

describe('nav/openNote', () => {
  it('opens a note', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openNote',
      payload: { id: 'n1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(initialNav, action);

    // Assert: check the outcome
    expect(result).toEqual({
      activeNoteId: 'n1',
      activeCategoryId: null,
    });
  });

  it('replaces the active note when another one is opened', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openNote',
      payload: { id: 'n2' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toEqual({
      activeNoteId: 'n2',
      activeCategoryId: 'c2',
    });
  });
});

describe('nav/closeNote', () => {
  it('replaces the active category when another one is opened', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    expect(result).toEqual({ activeNoteId: null, activeCategoryId: 'c2' });
  });
});
