import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import type { Player } from '../../state/types';
import { dropIndex, type RowBox } from './dropIndex';

/** How close to the edge of the visible area a drag starts scrolling, in px. */
const SCROLL_EDGE = 64;
const SCROLL_STEP = 8;

/** What a drag needs to keep between pointer events. */
interface DragSession {
  pointerId: number;
  player: Player;
  from: number;
  rows: RowBox[];
  scroller: Element;
  startY: number;
  startScroll: number;
  y: number;
  frame: number;
}

/** What a drag looks like right now. */
interface Drag {
  from: number;
  to: number;
  /** How far the dragged row has moved, including any scrolling. */
  distance: number;
  /** How far the rows it passes move to make room. */
  space: number;
}

function findScroller(element: Element): Element {
  for (let el = element.parentElement; el; el = el.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(el).overflowY)) return el;
  }
  return document.scrollingElement ?? document.documentElement;
}

/** How far the dragged row can go up and down before it leaves the list. */
function limits({ from, rows }: DragSession): [number, number] {
  const last = rows[rows.length - 1];
  const row = rows[from];
  return [rows[0].top - row.top, last.top + last.height - row.top - row.height];
}

function measure(session: DragSession): Drag {
  const { from, rows, scroller, startY, startScroll, y } = session;
  const [highest, lowest] = limits(session);
  const dragged = y - startY + scroller.scrollTop - startScroll;
  const distance = Math.max(highest, Math.min(dragged, lowest));
  const gap = rows[1].top - rows[0].top - rows[0].height;
  return {
    from,
    to: dropIndex(rows, from, distance),
    distance,
    space: rows[from].height + gap,
  };
}

/** Scrolls if the pointer is near an edge and the list continues that way. */
function scrollAtEdge(session: DragSession): boolean {
  const { scroller, y, startY } = session;
  const isPage = scroller === document.scrollingElement;
  const box = scroller.getBoundingClientRect();
  const top = isPage ? 0 : box.top;
  const bottom = isPage ? window.innerHeight : box.bottom;
  const [highest, lowest] = limits(session);
  const { distance } = measure(session);
  const before = scroller.scrollTop;
  if (y < startY && y < top + SCROLL_EDGE && distance > highest) {
    scroller.scrollTop -= SCROLL_STEP;
  } else if (y > startY && y > bottom - SCROLL_EDGE && distance < lowest) {
    scroller.scrollTop += SCROLL_STEP;
  }
  return scroller.scrollTop !== before;
}

interface ReorderablePlayerListProps {
  players: Player[];
  onMove: (id: string, toIndex: number) => void;
  /** Extra controls at the end of each row. */
  renderActions?: (player: Player) => ReactNode;
  /** Always use dark colours and shorter rows, for sheets on the game screen. */
  inSheet?: boolean;
}

/** Players in order, each with a handle that moves them by dragging or with the arrow keys. */
export function ReorderablePlayerList({
  players,
  onMove,
  renderActions,
  inSheet = false,
}: ReorderablePlayerListProps) {
  const [announcement, setAnnouncement] = useState('');
  const [drag, setDrag] = useState<Drag | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const sessionRef = useRef<DragSession | null>(null);

  function endDrag() {
    if (sessionRef.current) cancelAnimationFrame(sessionRef.current.frame);
    sessionRef.current = null;
    setDrag(null);
  }

  // Stop scrolling if the list goes away during a drag
  useEffect(
    () => () => {
      if (sessionRef.current) cancelAnimationFrame(sessionRef.current.frame);
    },
    []
  );

  function move(player: Player, toIndex: number) {
    if (toIndex < 0 || toIndex >= players.length || players[toIndex].id === player.id) return;
    onMove(player.id, toIndex);
    setAnnouncement(`${player.name}, ${toIndex + 1} of ${players.length}`);
  }

  function handleKeyDown(e: KeyboardEvent, index: number) {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault(); // Keep the page from scrolling
    move(players[index], index + (e.key === 'ArrowUp' ? -1 : 1));
  }

  function handlePointerDown(e: PointerEvent<HTMLButtonElement>, from: number) {
    if (sessionRef.current || e.button !== 0) return;
    const list = listRef.current!;
    e.currentTarget.setPointerCapture(e.pointerId);
    const scroller = findScroller(list);
    const session: DragSession = {
      pointerId: e.pointerId,
      player: players[from],
      from,
      rows: [...list.children].map((row) => {
        const { top, height } = row.getBoundingClientRect();
        return { top, height };
      }),
      scroller,
      startY: e.clientY,
      startScroll: scroller.scrollTop,
      y: e.clientY,
      frame: 0,
    };
    const tick = () => {
      if (scrollAtEdge(session)) setDrag(measure(session));
      session.frame = requestAnimationFrame(tick);
    };
    session.frame = requestAnimationFrame(tick);
    sessionRef.current = session;
    setDrag(measure(session));
  }

  function handlePointerMove(e: PointerEvent) {
    const session = sessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    session.y = e.clientY;
    setDrag(measure(session));
  }

  function handlePointerUp(e: PointerEvent) {
    const session = sessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    session.y = e.clientY;
    const { from, to } = measure(session);
    endDrag();
    // Ignore the drag if the list changed meanwhile, such as with another finger
    if (players.length === session.rows.length && players[from].id === session.player.id) {
      move(session.player, to);
    }
  }

  function handlePointerCancel(e: PointerEvent) {
    if (sessionRef.current?.pointerId === e.pointerId) endDrag();
  }

  /** Moves the dragged row with the pointer, and the rows it has passed out of its way. */
  function offset(index: number): number {
    if (!drag) return 0;
    const { from, to, distance, space } = drag;
    if (index === from) return distance;
    if (index > from && index <= to) return -space;
    if (index < from && index >= to) return space;
    return 0;
  }

  return (
    <>
      <ul
        ref={listRef}
        className={`flex flex-col ${inSheet ? 'gap-1' : 'gap-2'}`}
        aria-label="Players"
      >
        {players.map((player, index) => (
          <li
            key={player.id}
            className={`flex items-center rounded-xl pr-4 ${
              inSheet ? 'text-white' : 'py-3 text-zinc-900 dark:text-white'
            } ${players.length > 1 ? 'pl-1' : 'pl-4'} ${
              // The dragged row is lighter in the dark, so it stands out from those it passes
              index === drag?.from
                ? `relative z-10 shadow-lg ${inSheet ? 'bg-zinc-700' : 'bg-zinc-100 dark:bg-zinc-700'}`
                : inSheet
                  ? 'bg-zinc-800'
                  : 'bg-zinc-100 dark:bg-zinc-800'
            } ${drag && index !== drag.from ? 'motion-safe:transition-transform' : ''}`}
            style={drag ? { transform: `translateY(${offset(index)}px)` } : undefined}
          >
            {players.length > 1 && (
              <button
                type="button"
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPointerDown={(e) => handlePointerDown(e, index)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onLostPointerCapture={handlePointerCancel}
                className={`flex size-12 cursor-grab touch-none select-none shrink-0 items-center justify-center ${
                  inSheet ? 'text-zinc-400' : 'text-zinc-600 dark:text-zinc-400'
                }`}
                aria-label={`Move ${player.name}`}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="size-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M2 4.5h12M2 8h12M2 11.5h12" />
                </svg>
              </button>
            )}
            <span className="min-w-0 flex-1 text-base wrap-anywhere">{player.name}</span>
            {renderActions?.(player)}
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
