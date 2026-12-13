import { describe, it, expect } from 'vitest';
import { navReducer, initialNav, type NavState } from './navReducer';

const baseState: NavState = {
  ...initialNav,
  activeCategoryId: 'c1',
  activeCategoryIds: ['c1', 'c2'],
  activeNoteIds: { ['c1']: null, ['c2']: 'n3' },
  openNoteIds: { ['c1']: [], ['c2']: ['n3', 'n4'] },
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
    expect(result.activeCategoryId).toBe('c1');
    expect(result.activeCategoryIds).toEqual(['c1']);
  });

  it('opens a category that already is on the list', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openCategory',
      payload: { id: 'c1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toBe('c1');
    expect(result.activeCategoryIds).toEqual(baseState.activeCategoryIds);
  });
});

describe('nav/goHome', () => {
  it('return to dashboard, without removing the tabs', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/goHome',
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toBe(null);
    expect(result.activeCategoryIds).toEqual(baseState.activeCategoryIds);
  });
});

describe('nav/closeCategory', () => {
  it('closes a category and opens the next from the right', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toBe('c2');
    expect(result.activeCategoryIds).toEqual(['c2']);
  });

  it('closes a category and opens the next from the left', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c2' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toBe('c1');
    expect(result.activeCategoryIds).toEqual(['c1']);
  });

  it('closes a category that is not active', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toEqual(baseState);
  });
});

describe('nav/openNote', () => {
  it('opens a new note', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/openNote',
      payload: { id: 'n1', categoryId: 'c1' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c1']).toEqual('n1');
    expect(result.openNoteIds['c1'].includes('n1')).toEqual(true);
  });
});

describe('nav/closeNote', () => {
  it('closes a active note', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c2', id: 'n3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c2']).toEqual('n4');
    expect(result.openNoteIds['c2'].includes('n3')).toEqual(false);
  });

  describe('nav/showNoteList', () => {
    it('opens a category (if closed) and returns it noteList (null)', () => {
      const action = {
        type: 'nav/showNoteList',
        payload: { categoryId: 'c2' },
      } as const;

      // Act: run the code under test
      const result = navReducer(baseState, action);

      // Assert: check the outcome
      expect(result.activeNoteIds['c2']).toEqual(null);
      expect(result.openNoteIds['c2']).toEqual(baseState.openNoteIds['c2']);
    });
  });
});
