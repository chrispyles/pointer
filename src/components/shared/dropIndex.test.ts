import { dropIndex } from './dropIndex';

/** Stacks rows of the given heights with a 10px gap. */
function stack(...heights: number[]) {
  let top = 0;
  return heights.map((height) => {
    const row = { top, height };
    top += height + 10;
    return row;
  });
}

describe('dropIndex', () => {
  const even = stack(50, 50, 50, 50);

  it.each([
    [0, 0, 0],
    [0, 34, 0],
    [0, 36, 1],
    [0, 120, 2],
    [3, -34, 3],
    [3, -36, 2],
    [3, -120, 1],
    [1, 60, 2],
    [1, -60, 0],
  ])('moves row %i by %ipx to position %i', (from, distance, expected) => {
    expect(dropIndex(even, from, distance)).toBe(expected);
  });

  it('stops at either end', () => {
    expect(dropIndex(even, 1, 5000)).toBe(3);
    expect(dropIndex(even, 2, -5000)).toBe(0);
  });

  it('allows for rows of different heights', () => {
    const uneven = stack(50, 100, 20);
    // Past the tall row's middle needs 10 + 50px; the short row below it, 120 + 10px
    expect(dropIndex(uneven, 0, 59)).toBe(0);
    expect(dropIndex(uneven, 0, 61)).toBe(1);
    expect(dropIndex(uneven, 0, 131)).toBe(2);
    // A tall row passes a short one after a small movement, without jumping back
    expect(dropIndex(uneven, 1, 21)).toBe(2);
    expect(dropIndex(uneven, 2, -61)).toBe(1);
  });
});
