import { describe, it, expect } from 'vitest';
import { navReducer, initialNav, type NavState } from './navReducer';

const baseState: NavState = {
  activeCategoryId: 'c1',
  openCategoryIds: ['c1', 'c2'],
  activeNoteIds: { c1: null, c2: 'n3' },
  openNoteIds: { c1: [], c2: ['n3', 'n4'] },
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
    expect(result.openCategoryIds).toEqual(['c1']);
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
    expect(result.openCategoryIds).toEqual(baseState.openCategoryIds);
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
    expect(result.openCategoryIds).toEqual(baseState.openCategoryIds);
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
    expect(result.openCategoryIds).toEqual(['c2']);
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
    expect(result.openCategoryIds).toEqual(['c1']);
  });

  it('returns the same state when the category is not open', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });

  it('closes a open but inactive category', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c2' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toEqual('c1');
    expect(result.openCategoryIds).not.toContain('c2');
  });

  it('closes a category and also forgets that categories note tabs', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeCategory',
      payload: { id: 'c2' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.openCategoryIds).toEqual(['c1']);
    expect(result.activeNoteIds['c2']).toBeUndefined();
    expect(result.openNoteIds['c2']).toBeUndefined();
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
    expect(result.openNoteIds['c1']).toEqual(['n1']);
  });

  it('opens a note and its category', () => {
    const action = {
      type: 'nav/openNote',
      payload: { id: 'n4', categoryId: 'c2' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c2']).toEqual('n4');
    expect(result.activeCategoryId).toEqual('c2');
  });
});

describe('nav/closeNote', () => {
  it('closes an active note', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c2', id: 'n3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c2']).toEqual('n4');
    expect(result.openNoteIds['c2']).not.toContain('n3');
  });

  it('closes an inactive note, keeping the active one', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c2', id: 'n4' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c2']).toEqual('n3');
    expect(result.openNoteIds['c2']).not.toContain('n4');
  });

  it('closes a non existing note', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c2', id: 'n5' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });

  it('closes a note with a non existing category', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c4', id: 'n8' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });

  it('close the last note, returning null', () => {
    // Arrange: set up the input
    const testState: NavState = {
      ...baseState,
      openNoteIds: {
        c2: ['n3'],
      },
    };

    const action = {
      type: 'nav/closeNote',
      payload: { categoryId: 'c2', id: 'n3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(testState, action);

    // Assert: check the outcome
    expect(result.activeNoteIds['c2']).toEqual(null);
  });
});

describe('nav/showNoteList', () => {
  it('opens a category (if closed) and returns it noteList (null)', () => {
    const action = {
      type: 'nav/showNoteList',
      payload: { categoryId: 'c3' },
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    // Assert: check the outcome
    expect(result.activeCategoryId).toEqual('c3');
    expect(result.activeNoteIds['c3']).toEqual(null);
    expect(result.openNoteIds['c2']).toEqual(baseState.openNoteIds['c2']);
    expect(result.openNoteIds['c1']).toEqual(baseState.openNoteIds['c1']);
    expect(result.activeNoteIds['c1']).toEqual(null);
    expect(result.activeNoteIds['c2']).toEqual('n3');
    expect(result.openNoteIds['c3']).toEqual([]);
  });
});

describe('immutability test', () => {
  it('does not mutate the original state', () => {
    const snapshot = structuredClone(baseState);

    navReducer(baseState, { type: 'nav/closeCategory', payload: { id: 'c1' } });

    expect(baseState).toEqual(snapshot);
  });

  it('openNote does not mutate the original state', () => {
    const snapshot = structuredClone(baseState);

    navReducer(baseState, {
      type: 'nav/openNote',
      payload: { categoryId: 'c1', id: 'n1' },
    });

    expect(baseState).toEqual(snapshot);
  });
});
