import { useGame } from '../../state/GameContext'
import type { Player } from '../../state/types'

interface PlayerCardProps {
  player: Player
  score: number
  increment: number
  isLeader: boolean
}

export function PlayerCard({ player, score, increment, isLeader }: PlayerCardProps) {
  const { dispatch } = useGame()

  return (
    <div
      className={`flex items-center justify-between rounded-2xl px-4 py-5 ${
        isLeader
          ? 'bg-amber-50 ring-2 ring-amber-400 dark:bg-amber-950/30 dark:ring-amber-500'
          : 'bg-zinc-100 dark:bg-zinc-800'
      }`}
    >
      {/* Decrement */}
      <button
        type="button"
        onClick={() =>
          dispatch({ type: 'UPDATE_SCORE', payload: { id: player.id, delta: -increment } })
        }
        className="flex min-h-14 min-w-14 items-center justify-center rounded-xl bg-white text-2xl font-bold text-zinc-700 shadow-sm active:bg-zinc-100 dark:bg-zinc-700 dark:text-zinc-200 dark:active:bg-zinc-600"
        aria-label={`Decrease ${player.name} score by ${increment}`}
      >
        −
      </button>

      {/* Name + score */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{player.name}</span>
        <span className="text-4xl font-bold tabular-nums text-zinc-900 dark:text-white">
          {score}
        </span>
        {isLeader && (
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
            Leader
          </span>
        )}
      </div>

      {/* Increment */}
      <button
        type="button"
        onClick={() =>
          dispatch({ type: 'UPDATE_SCORE', payload: { id: player.id, delta: increment } })
        }
        className="flex min-h-14 min-w-14 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold text-white shadow-sm active:bg-indigo-700"
        aria-label={`Increase ${player.name} score by ${increment}`}
      >
        +
      </button>
    </div>
  )
}
