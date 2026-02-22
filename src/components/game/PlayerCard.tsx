import { useEffect, useRef } from 'react';
import type { Player } from '../../state/types';

interface PlayerCardProps {
  player: Player;
  score: number;
  isLeader: boolean;
  onScoreInput: () => void;
}

export function PlayerCard({ player, score, isLeader, onScoreInput }: PlayerCardProps) {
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
      className={`flex items-center rounded-2xl ${
        isLeader
          ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30 dark:ring-amber-500'
          : 'bg-zinc-100 dark:bg-zinc-800'
      }`}
    >
      {/* Tappable score area */}
      <button
        type="button"
        onClick={onScoreInput}
        className="flex flex-1 flex-col items-center gap-1 px-4 py-5 active:opacity-70"
        aria-label={`Enter score for ${player.name}`}
      >
        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{player.name}</span>
        <span
          ref={scoreRef}
          className="text-4xl font-bold tabular-nums text-zinc-900 dark:text-white"
        >
          {score}
        </span>
        {isLeader ? (
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
            Leader
          </span>
        ) : (
          <span className="text-xs text-zinc-400 dark:text-zinc-500" aria-hidden="true">
            tap to score
          </span>
        )}
      </button>
    </div>
  );
}
