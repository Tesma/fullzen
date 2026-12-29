import { describe, expect, it } from 'vitest';
import { initialData, reducer } from '../../store/reducer';
import { baseState } from '../../test/fixtures';
import { diffData } from './diff';

describe('diffData', () => {
  it('compares two different states', () => {
    // Arrange: set up the input
    const prev = initialData;
    const next = baseState;

    // Act: run the code under test
    const diff = diffData(prev, next);

    // Assert: check the outcome
    expect(diff.categories.put.length > 0).toEqual(true);
    expect(diff.categories.remove.length === 0).toEqual(true);
    expect(diff.notes.put.length > 0).toEqual(true);
    expect(diff.notes.remove.length === 0).toEqual(true);
    expect(diff.sections.put.length > 0).toEqual(true);
    expect(diff.sections.remove.length === 0).toEqual(true);
  });

  it('compares two equal states', () => {
    // Arrange: set up the input
    const prev = baseState;
    const next = baseState;

    // Act: run the code under test
    const diff = diffData(prev, next);

    // Assert: check the outcome
    expect(diff.categories.put).toHaveLength(0);
    expect(diff.categories.remove).toHaveLength(0);
    expect(diff.notes.put).toHaveLength(0);
    expect(diff.notes.remove).toHaveLength(0);
    expect(diff.sections.put).toHaveLength(0);
    expect(diff.sections.remove).toHaveLength(0);
  });

  it('compares two states after deleting one category', () => {
    // Arrange: set up the input
    const prev = baseState;
    const next = reducer(baseState, {
      type: 'category/delete',
      payload: { id: 'c1' },
    });

    // Act: run the code under test
    const diff = diffData(prev, next);

    // Assert: check the outcome
    expect(diff.categories.remove).toEqual(['c1']);
    expect(diff.notes.remove).toEqual(['n1']);
    expect(diff.sections.remove).toEqual(['s1', 's3']);
  });

  it('compares two states after creating one category', () => {
    // Arrange: set up the input
    const prev = initialData;
    const next = reducer(initialData, {
      type: 'category/add',
      payload: {
        id: 'c1',
        name: 'Work',
        now: 0,
        color: 'white',
      },
    });

    // Act: run the code under test
    const diff = diffData(prev, next);

    // Assert: check the outcome
    expect(diff.categories.put[0]).toEqual({
      id: 'c1',
      name: 'Work',
      createdAt: 0,
      updatedAt: 0,
      color: 'white',
    });
  });

  it('compares two states after updating one category', () => {
    // Arrange: set up the input
    const prev = baseState;
    const next = reducer(baseState, {
      type: 'category/update',
      payload: {
        id: 'c1',
        name: 'Update Test',
        now: 500,
        color: 'brown',
      },
    });

    // Act: run the code under test
    const diff = diffData(prev, next);

    // Assert: check the outcome
    expect(diff.categories.put[0]).toEqual({
      id: 'c1',
      name: 'Update Test',
      color: 'brown',
      createdAt: 1,
      updatedAt: 500,
    });
  });
});
