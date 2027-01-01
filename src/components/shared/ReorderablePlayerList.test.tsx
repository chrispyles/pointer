import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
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

  describe('by dragging', () => {
    // This jsdom has no pointer events, pointer capture or layout, so stand in for them with
    // rows 50px tall and 10px apart
    beforeEach(() => {
      window.PointerEvent ??= class extends MouseEvent {
        pointerId: number;
        constructor(type: string, init: PointerEventInit = {}) {
          super(type, init);
          this.pointerId = init.pointerId ?? 0;
        }
      } as typeof PointerEvent;
      HTMLElement.prototype.setPointerCapture = jest.fn();
      jest.spyOn(HTMLLIElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLLIElement
      ) {
        const index = [...this.parentElement!.children].indexOf(this);
        return { top: index * 60, height: 50 } as DOMRect;
      });
    });
    afterEach(() => jest.restoreAllMocks());

    const pointer = { pointerId: 1, button: 0 };
    function drag(name: string, distance: number) {
      fireEvent.pointerDown(handle(name), { ...pointer, clientY: 100 });
      fireEvent.pointerMove(handle(name), { ...pointer, clientY: 100 + distance });
    }
    const drop = (name: string, distance: number) =>
      fireEvent.pointerUp(handle(name), { ...pointer, clientY: 100 + distance });

    it('moves a player once, when they are dropped', () => {
      setup('Alice', 'Bob', 'Carol');
      drag('Alice', 125);
      expect(onMove).not.toHaveBeenCalled();
      drop('Alice', 125);
      expect(onMove.mock.calls).toEqual([['Alice', 2]]);
      expect(order()).toEqual(['Bob', 'Carol', 'Alice']);
      expect(screen.getByRole('status')).toHaveTextContent('Alice, 3 of 3');
    });

    it('moves a player up', () => {
      setup('Alice', 'Bob', 'Carol');
      drag('Carol', -60);
      drop('Carol', -60);
      expect(order()).toEqual(['Alice', 'Carol', 'Bob']);
    });

    it('does nothing when dropped in the same place', () => {
      setup('Alice', 'Bob');
      drag('Alice', 10);
      drop('Alice', 10);
      expect(onMove).not.toHaveBeenCalled();
    });

    it('keeps the order when the drag is interrupted', () => {
      setup('Alice', 'Bob');
      drag('Alice', 60);
      fireEvent.pointerCancel(handle('Alice'), pointer);
      drop('Alice', 60);
      expect(onMove).not.toHaveBeenCalled();
      expect(order()).toEqual(['Alice', 'Bob']);
    });

    it('ignores a second finger', () => {
      setup('Alice', 'Bob', 'Carol');
      drag('Alice', 60);
      fireEvent.pointerDown(handle('Carol'), { pointerId: 2, button: 0, clientY: 200 });
      fireEvent.pointerUp(handle('Carol'), { pointerId: 2, button: 0, clientY: 0 });
      expect(onMove).not.toHaveBeenCalled();
      drop('Alice', 60);
      expect(onMove.mock.calls).toEqual([['Alice', 1]]);
    });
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
