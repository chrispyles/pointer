import { useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Player } from '../../state/types';

interface ReorderablePlayerListProps {
  players: Player[];
  onMove: (id: string, toIndex: number) => void;
  /** Extra controls at the end of each row. */
  renderActions?: (player: Player) => ReactNode;
  /** Always use dark colours and shorter rows, for sheets on the game screen. */
  inSheet?: boolean;
}

/** Players in order, each with a handle that moves them with the arrow keys. */
export function ReorderablePlayerList({
  players,
  onMove,
  renderActions,
  inSheet = false,
}: ReorderablePlayerListProps) {
  const [announcement, setAnnouncement] = useState('');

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

  return (
    <>
      <ul className={`flex flex-col ${inSheet ? 'gap-1' : 'gap-2'}`} aria-label="Players">
        {players.map((player, index) => (
          <li
            key={player.id}
            className={`flex items-center rounded-xl pr-4 ${
              inSheet
                ? 'bg-zinc-800 text-white'
                : 'bg-zinc-100 py-3 text-zinc-900 dark:bg-zinc-800 dark:text-white'
            } ${players.length > 1 ? 'pl-1' : 'pl-4'}`}
          >
            {players.length > 1 && (
              <button
                type="button"
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`flex size-12 shrink-0 items-center justify-center ${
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
