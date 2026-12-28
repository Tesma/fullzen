import { describe, it, expect } from 'vitest';
import { reducer, initialData } from './reducer';
import { baseState } from '../test/fixtures';
import { snapshotCategory, snapshotNote } from './snapshots';
import type { AppData } from '../types';

//#region Add

describe('reducer: category/add', () => {
  it('adds a category to the state', () => {
    // Arrange: set up the input
    const action = {
      type: 'category/add',
      payload: { id: 'c1', name: 'Test', color: '#6366f1', now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(initialData, action);

    // Assert: check the outcome
    expect(result.categories['c1']).toEqual({
      id: 'c1',
      name: 'Test',
      color: '#6366f1',
      createdAt: 1000,
      updatedAt: 1000,
    });
  });
});

describe('reducer: note/add', () => {
  it('adds a note to the state with a null thumbnail', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/add',
      payload: {
        id: 'n3',
        categoryId: 'c1',
        title: 'Test',
        thumbnailUrl: null,
        now: 1000,
      },
    } as const;

    // Act: run the code under test
    const result = reducer(initialData, action);

    // Assert: check the outcome
    expect(result.notes['n3']).toEqual({
      id: 'n3',
      categoryId: 'c1',
      title: 'Test',
      createdAt: 1000,
      updatedAt: 1000,
      thumbnailUrl: undefined,
    });
  });

  it('adds a note to the state with a thumbnail', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/add',
      payload: {
        id: 'n3',
        categoryId: 'c1',
        title: 'Test',
        thumbnailUrl: 'https://example.com/test.png',
        now: 1000,
      },
    } as const;

    // Act: run the code under test
    const result = reducer(initialData, action);

    // Assert: check the outcome
    expect(result.notes['n3']).toEqual({
      id: 'n3',
      categoryId: 'c1',
      title: 'Test',
      createdAt: 1000,
      updatedAt: 1000,
      thumbnailUrl: 'https://example.com/test.png',
    });
  });
});

//#endregion

//#region Updates

describe('reducer: category/update', () => {
  it('updates a category', () => {
    // Arrange: set up the input
    const action = {
      type: 'category/update',
      payload: { id: 'c1', name: 'Test', now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.categories['c1']).toEqual({
      id: 'c1',
      name: 'Test',
      color: '#111111',
      createdAt: 1,
      updatedAt: 1000,
    });
  });

  it('returns the same state when the id does not exist', () => {
    // Arrange: set up the input
    const action = {
      type: 'category/update',
      payload: { id: 'does-not-exist', name: 'Test', now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });
});

describe('reducer: note/update', () => {
  it('returns the same state when the id does not exist', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/update',
      payload: { id: 'does-not-exist', title: 'Test', now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });

  it('keeps the existing thumbnail when none is given', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/update',
      payload: { id: 'n1', thumbnailUrl: undefined, now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.notes['n1']?.thumbnailUrl).toEqual(
      'https://example.com/a.png',
    );
  });

  it('updates a note with valid thumbnailUrl', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/update',
      payload: {
        id: 'n1',
        thumbnailUrl: 'https://example.com/b.png',
        now: 1000,
      },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.notes['n1']?.thumbnailUrl).toEqual(
      'https://example.com/b.png',
    );
  });

  it('updates a note with a null thumbnailUrl', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/update',
      payload: { id: 'n1', thumbnailUrl: null, now: 1000 },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.notes['n1']?.thumbnailUrl).toBeUndefined();
  });
});

//#endregion

//#region Deletes

describe('reducer: section/delete', () => {
  it('deletes a section', () => {
    // Arrange: set up the input
    const action = {
      type: 'section/delete',
      payload: { id: 's1' },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.sections['s1']).toBeUndefined();
    expect(result.sections['s2']).toBe(baseState.sections['s2']);
  });
});

describe('reducer: note/delete', () => {
  it('deletes a note and its child sections', () => {
    // Arrange: set up the input
    const action = {
      type: 'note/delete',
      payload: { id: 'n1' },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.notes['n1']).toBeUndefined();
    expect(result.sections['s1']).toBeUndefined(); // child section gone
    expect(result.notes['n2']).toEqual(baseState.notes['n2']); // other note intact
    expect(result.sections['s2']).toEqual(baseState.sections['s2']); // other section intact
  });
});

describe('reducer: category/delete', () => {
  it('deletes a category and its child notes and notes sections', () => {
    // Arrange: set up the input
    const action = {
      type: 'category/delete',
      payload: { id: 'c1' },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result.categories['c1']).toBeUndefined();
    expect(result.notes['n1']).toBeUndefined();
    expect(result.sections['s1']).toBeUndefined();
    expect(result.categories['c2']).toEqual(baseState.categories['c2']);
    expect(result.notes['n2']).toEqual(baseState.notes['n2']);
    expect(result.sections['s2']).toEqual(baseState.sections['s2']);
  });
});

//#endregion

//#region Restore

describe('category/restore', () => {
  it('deletes and restore a category', () => {
    // Arrange: set up the input
    const snapshot = snapshotCategory(baseState, 'c1') as AppData;
    const action = {
      type: 'category/delete',
      payload: { id: 'c1' },
    } as const;
    const restoreAction = {
      type: 'category/restore',
      payload: { id: 'c1', data: snapshot },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);
    const restoreResult = reducer(result, restoreAction);

    // Assert: check the outcome
    expect(result.categories['c1']).toBeUndefined();
    expect(result.notes['n1']).toBeUndefined();
    expect(result.sections['s1']).toBeUndefined();
    expect(restoreResult).toEqual(baseState);
  });

  it('tries to restore an existing category', () => {
    // Arrange: set up the input
    const snapshot = snapshotCategory(baseState, 'c1')!;
    const action = {
      type: 'category/restore',
      payload: { id: 'c1', data: snapshot },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });
});

describe('note/restore', () => {
  it('deletes and restore a note', () => {
    // Arrange: set up the input
    const snapshot = snapshotNote(baseState, 'n1')!;
    const action = {
      type: 'note/delete',
      payload: { id: 'n1' },
    } as const;
    const restoreAction = {
      type: 'note/restore',
      payload: { id: 'n1', data: snapshot },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);
    const restoreResult = reducer(result, restoreAction);

    // Assert: check the outcome
    expect(result.notes['n1']).toBeUndefined();
    expect(result.sections['s1']).toBeUndefined();
    expect(restoreResult).toEqual(baseState);
  });
});

describe('section/restore', () => {
  it('deletes and restore a section', () => {
    // Arrange: set up the input
    const deleteAction = {
      type: 'section/delete',
      payload: {
        id: 's1',
      },
    } as const;

    const toRestore = baseState.sections['s1'];
    const restoreAction = {
      type: 'section/restore',
      payload: {
        section: toRestore,
      },
    } as const;

    // Act: run the code under test
    const resultDelete = reducer(baseState, deleteAction);
    const resultRestore = reducer(resultDelete, restoreAction);

    // Assert: check the outcome
    expect(resultDelete.sections['s1']).toBeUndefined();
    expect(resultRestore.sections['s1']).toEqual(baseState.sections['s1']);
  });

  it('tries to restore an already existing section', () => {
    // Arrange: set up the input
    const action = {
      type: 'section/restore',
      payload: {
        section: baseState.sections['s1'],
      },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result).toEqual(baseState);
  });

  it('tries to restore a section with a non existing noteId', () => {
    // Arrange: set up the input
    const section = {
      id: 's4',
      noteId: 'n3',
      content: 'Test',
      createdAt: 0,
      updatedAt: 0,
    };

    const action = {
      type: 'section/restore',
      payload: {
        section,
      },
    } as const;

    // Act: run the code under test
    const result = reducer(baseState, action);

    // Assert: check the outcome
    expect(result).toBe(baseState);
  });
});

//#endregion

describe('immutability test', () => {
  it('does not mutate the original state', () => {
    const snapshot = structuredClone(baseState);

    reducer(baseState, { type: 'category/delete', payload: { id: 'c1' } });

    expect(baseState).toEqual(snapshot);
  });
});
