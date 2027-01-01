import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReorderablePlayerList } from './ReorderablePlayerList';

const onMove = jest.fn();

/** Keeps its own order, as the game state does in the app. */
function List({ names }: { names: string[] }) {
  const [players, setPlayers] = useState(names.map((name) => ({ id: name, name })));
  return (
    <ReorderablePlayerList
      players={players}
      onMove={(id, toIndex) => {
        onMove(id, toIndex);
        setPlayers((current) => {
          const rest = current.filter((p) => p.id !== id);
          return [...rest.slice(0, toIndex), { id, name: id }, ...rest.slice(toIndex)];
        });
      }}
      renderActions={(player) => <button type="button">Remove {player.name}</button>}
    />
  );
}

const setup = (...names: string[]) => render(<List names={names} />);
const handle = (name: string) => screen.getByRole('button', { name: `Move ${name}` });
const order = () =>
  screen.getAllByRole('button', { name: /^Move/ }).map((b) => b.ariaLabel!.replace('Move ', ''));

describe('ReorderablePlayerList', () => {
  beforeEach(() => onMove.mockClear());

  it('lists players in order with a handle and their actions', () => {
    setup('Alice', 'Bob');
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'AliceRemove Alice',
      'BobRemove Bob',
    ]);
    expect(order()).toEqual(['Alice', 'Bob']);
  });

  it('has no handle for a single player', () => {
    setup('Alice');
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Move/ })).not.toBeInTheDocument();
  });

  describe('with the keyboard', () => {
    it('moves a player, keeps focus on their handle and announces the position', async () => {
      setup('Alice', 'Bob', 'Carol');
      handle('Alice').focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(order()).toEqual(['Bob', 'Alice', 'Carol']);
      expect(handle('Alice')).toHaveFocus();
      expect(screen.getByRole('status')).toHaveTextContent('Alice, 2 of 3');

      await userEvent.keyboard('{ArrowDown}');
      expect(order()).toEqual(['Bob', 'Carol', 'Alice']);
      await userEvent.keyboard('{ArrowUp}{ArrowUp}');
      expect(order()).toEqual(['Alice', 'Bob', 'Carol']);
      expect(handle('Alice')).toHaveFocus();
      expect(screen.getByRole('status')).toHaveTextContent('Alice, 1 of 3');
    });

    it('does nothing past either end', async () => {
      setup('Alice', 'Bob');
      handle('Alice').focus();
      await userEvent.keyboard('{ArrowUp}');
      handle('Bob').focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(onMove).not.toHaveBeenCalled();
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });
  });
});
