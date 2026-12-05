import { describe, it, expect } from 'vitest';
import { navReducer, initialNav, type NavState } from './navReducer';

const baseState: NavState = {
  activeCategoryId: 'c2',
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
    });
  });
});

describe('nav/goHome', () => {
  it('sreturns to the dashboard', () => {
    // Arrange: set up the input
    const action = {
      type: 'nav/goHome',
    } as const;

    // Act: run the code under test
    const result = navReducer(baseState, action);

    expect(result).toEqual({ activeCategoryId: null });
  });
});
