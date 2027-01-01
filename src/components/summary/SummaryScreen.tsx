import { useGame } from '../../state/GameContext';
import { rankPlayers } from '../../state/rankPlayers';
import { ScoringRuleButton } from '../shared/ScoringRuleButton';

export function SummaryScreen() {
  const { state, dispatch } = useGame();

  const ranked = rankPlayers(state);

  return (
    <main className="flex min-h-dvh flex-col bg-white px-4 py-6 dark:bg-zinc-950">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Game Over</h1>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Final scores</p>
        <ScoringRuleButton />
      </div>

      {/* Ranked player list */}
      <div className="flex flex-col gap-3">
        {ranked.map(({ player }, index) => {
          const isWinner = index === 0;
          return (
            <div
              key={player.id}
              className={`flex items-center gap-4 rounded-2xl px-4 py-4 ${
                isWinner
                  ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30 dark:ring-amber-500'
                  : 'bg-zinc-100 dark:bg-zinc-800'
              }`}
            >
              {/* Rank */}
              <span
                className={`w-8 text-center text-lg font-bold ${
                  isWinner
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {index + 1}
              </span>

              {/* Name */}
              <span
                className={`flex-1 text-base font-semibold ${
                  isWinner ? 'text-amber-700 dark:text-amber-300' : 'text-zinc-900 dark:text-white'
                }`}
              >
                {player.name}
                {isWinner && (
                  <span className="ml-2 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                    Winner
                  </span>
                )}
              </span>

              {/* Score */}
              <span
                className={`text-xl font-bold tabular-nums ${
                  isWinner ? 'text-amber-700 dark:text-amber-300' : 'text-zinc-900 dark:text-white'
                }`}
              >
                {state.scores[player.id]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="mt-auto flex flex-col gap-3 pt-8">
        <button
          type="button"
          onClick={() => dispatch({ type: 'PLAY_AGAIN' })}
          className="min-h-12 w-full rounded-xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white active:bg-indigo-700"
        >
          Play Again
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'NEW_GAME' })}
          className="min-h-12 w-full rounded-xl bg-zinc-100 px-4 py-3 text-base font-semibold text-zinc-900 active:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:active:bg-zinc-700"
        >
          New Game
        </button>
      </div>
    </main>
  );
}
