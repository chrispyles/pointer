export interface RowBox {
  top: number;
  height: number;
}

const middle = (row: RowBox) => row.top + row.height / 2;

/**
 * Where a row lands after being dragged a distance from its place in a list. It passes a
 * neighbour once its leading edge crosses that neighbour's middle.
 */
export function dropIndex(rows: RowBox[], from: number, distance: number): number {
  const top = rows[from].top + distance;
  const bottom = top + rows[from].height;
  let index = from;
  if (distance > 0) {
    while (index < rows.length - 1 && bottom > middle(rows[index + 1])) index++;
  } else {
    while (index > 0 && top < middle(rows[index - 1])) index--;
  }
  return index;
}
