import { useState } from 'react'
import { useGame } from '../../state/GameContext'
import { PlayerCard } from './PlayerCard'
import { ConfirmSheet } from '../shared/ConfirmSheet'

export function GameScreen() {
  const { state, dispatch } = useGame()
  const [confirmOpen, setConfirmOpen] = useState(false)

  // Compute leader: player with the highest score (ties go to first in list)
  const leaderId = state.players.reduce<string | null>((best, player) => {
    if (best === null) return player.id
    return state.scores[player.id] > state.scores[best] ? player.id : best
  }, null)

  function handleEndGame() {
    setConfirmOpen(false)
    dispatch({ type: 'END_GAME' })
  }

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-950">
      <header className="px-4 py-4">
        <h1 className="text-lg font-bold text-white">Pointer</h1>
      </header>

      {/* Scrollable player list */}
      <main className="flex-1 overflow-y-auto px-4 pb-24">
        <div className="flex flex-col gap-3">
          {state.players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              score={state.scores[player.id]}
              increment={state.increment}
              isLeader={player.id === leaderId}
            />
          ))}
        </div>
      </main>

      {/* Fixed bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-zinc-800 bg-zinc-950 px-4 py-4">
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="min-h-12 w-full rounded-xl bg-red-600 px-4 py-3 text-base font-semibold text-white active:bg-red-700"
        >
          End Game
        </button>
      </div>

      <ConfirmSheet
        open={confirmOpen}
        title="End the game?"
        description="This will take you to the final scores. This cannot be undone."
        confirmLabel="End Game"
        onConfirm={handleEndGame}
        onCancel={() => setConfirmOpen(false)}
        destructive
      />
    </div>
  )
}
