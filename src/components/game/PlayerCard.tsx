import { useEffect, useId, useRef } from 'react';
import type { Player } from '../../state/types';

interface PlayerCardProps {
  player: Player;
  score: number;
  isLeader: boolean;
  /** Show only the name and total, for two-column layouts. */
  compact?: boolean;
  onScoreInput: () => void;
}

export function PlayerCard({
  player,
  score,
  isLeader,
  compact = false,
  onScoreInput,
}: PlayerCardProps) {
  const leaderId = useId();
  const prevScore = useRef(score);
  const scoreRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (score !== prevScore.current) {
      prevScore.current = score;
      const el = scoreRef.current;
      if (!el) return;
      // Remove and re-add to restart the CSS animation on each score change
      el.classList.remove('animate-score-flash');
      void el.offsetWidth; // force reflow so animation restarts
      el.classList.add('animate-score-flash');
    }
  }, [score]);

  return (
    <div
      className={`flex max-h-40 min-w-0 rounded-2xl ${
        isLeader
          ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30 dark:ring-amber-500'
          : 'bg-zinc-100 dark:bg-zinc-800'
      }`}
    >
      {/* Tappable score area */}
      <button
        type="button"
        onClick={onScoreInput}
        className="flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center px-2 py-1 active:opacity-70"
        aria-label={`Enter score for ${player.name}`}
        aria-describedby={isLeader ? leaderId : undefined}
      >
        <span className="flex max-w-full gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {compact && isLeader && (
            <span className="text-amber-700 dark:text-amber-400">
              <span aria-hidden="true">★</span>
              <span id={leaderId} className="sr-only">
                Leader
              </span>
            </span>
          )}
          <span className="truncate">{player.name}</span>
        </span>
        <span
          ref={scoreRef}
          className={`font-bold tabular-nums text-zinc-900 dark:text-white ${
            compact ? 'text-3xl leading-8' : 'text-4xl leading-none'
          }`}
        >
          {score}
        </span>
        {!compact && isLeader && (
          <span
            id={leaderId}
            className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400"
          >
            Leader
          </span>
        )}
        {!compact && !isLeader && (
          <span className="text-xs text-zinc-600 dark:text-zinc-400" aria-hidden="true">
            tap to score
          </span>
        )}
      </button>
    </div>
  );
}
