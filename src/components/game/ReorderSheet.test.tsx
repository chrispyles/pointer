import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReorderSheet } from './ReorderSheet';

const PLAYERS = ['Alice', 'Bob', 'Carol'].map((name) => ({ id: name, name }));

function setup(open = true) {
  const onMove = jest.fn();
  const onClose = jest.fn();
  render(<ReorderSheet open={open} players={PLAYERS} onMove={onMove} onClose={onClose} />);
  return { onMove, onClose };
}

describe('ReorderSheet', () => {
  it('renders nothing when closed', () => {
    setup(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('lists the players in order', () => {
    setup();
    expect(screen.getByRole('dialog', { name: 'Reorder players' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Alice',
      'Bob',
      'Carol',
    ]);
  });

  it('applies a move at once and stays open', async () => {
    const { onMove, onClose } = setup();
    screen.getByRole('button', { name: 'Move Alice' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(onMove).toHaveBeenCalledWith('Alice', 1);
    expect(onClose).not.toHaveBeenCalled();
  });

  it.each<[string, () => Promise<void>]>([
    ['Done', () => userEvent.click(screen.getByRole('button', { name: 'Done' }))],
    ['backdrop', () => userEvent.click(screen.getByRole('dialog').previousElementSibling!)],
    ['Escape', () => userEvent.keyboard('{Escape}')],
  ])('closes without moving anyone (%s)', async (_, close) => {
    const { onMove, onClose } = setup();
    await close();
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onMove).not.toHaveBeenCalled();
  });
});
