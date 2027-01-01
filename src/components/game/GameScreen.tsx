import { useState } from 'react';
import { useGame } from '../../state/GameContext';
import { rankPlayers } from '../../state/rankPlayers';
import { PlayerCard } from './PlayerCard';
import { ConfirmSheet } from '../shared/ConfirmSheet';
import { ScoreInputSheet } from '../shared/ScoreInputSheet';
import { ScoringRuleButton } from '../shared/ScoringRuleButton';
import { HistorySheet } from './HistorySheet';
import { ReorderSheet } from './ReorderSheet';
import { Toast } from '../shared/Toast';

/** Above this many players, cards go in two columns so every score fits on screen. */
const MAX_SINGLE_COLUMN_PLAYERS = 4;

export function GameScreen() {
  const { state, dispatch } = useGame();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [reorderOpen, setReorderOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });

  const activePlayer = state.players.find((p) => p.id === activePlayerId) ?? null;

  const twoColumns = state.players.length > MAX_SINGLE_COLUMN_PLAYERS;

  const canUndo = state.history.length > 0;

  // Everyone is level before the first score, so nobody is leading yet
  const leaderIds = new Set(
    state.history.length > 0
      ? rankPlayers(state)
          .filter(({ rank }) => rank === 1)
          .map(({ player }) => player.id)
      : []
  );

  function handleEndGame() {
    setConfirmOpen(false);
    dispatch({ type: 'END_GAME' });
  }

  function handleScoreSubmit(delta: number) {
    if (!activePlayerId) return;
    dispatch({ type: 'UPDATE_SCORE', payload: { id: activePlayerId, delta } });
    setActivePlayerId(null);
  }

  function handleUndo() {
    if (!canUndo) return;
    const last = state.history[state.history.length - 1];
    const player = state.players.find((p) => p.id === last.playerId);
    dispatch({ type: 'UNDO_SCORE' });

    const sign = last.delta >= 0 ? '+' : '−';
    const abs = Math.abs(last.delta);
    const name = player?.name ?? 'Unknown';
    const message = `Undone: ${sign}${abs} for ${name}`;

    setToast({ message, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2000);
  }

  return (
    <div data-screen="game" className="flex h-dvh flex-col bg-zinc-950">
      <header className="relative flex shrink-0 items-center justify-between px-4">
        <h1 className="text-lg font-bold text-white">Pointer</h1>
        <ScoringRuleButton alwaysDark />
        <Toast message={toast.message} visible={toast.visible} />
      </header>

      {/* Scrollable player list */}
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-1 pb-3">
        <div
          className={`grid min-h-full auto-rows-fr gap-2 ${twoColumns ? 'grid-cols-2' : 'grid-cols-1'}`}
        >
          {state.players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              score={state.scores[player.id]}
              isLeader={leaderIds.has(player.id)}
              compact={twoColumns}
              onScoreInput={() => setActivePlayerId(player.id)}
            />
          ))}
        </div>
      </main>

      {/* Bottom action bar */}
      <div className="shrink-0 border-t border-zinc-800 bg-zinc-950 px-4 py-4">
        {/* Secondary row: Undo + History + Reorder */}
        <div className="mb-3 flex gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            className="min-h-12 flex-1 rounded-xl bg-zinc-800 px-1 text-sm font-semibold text-zinc-300 disabled:opacity-40 active:bg-zinc-700"
            aria-label="Undo last score"
          >
            Undo ↩
          </button>
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="min-h-12 flex-1 rounded-xl bg-zinc-800 px-1 text-sm font-semibold text-zinc-300 active:bg-zinc-700"
            aria-label="View score history"
          >
            History ≡
          </button>
          <button
            type="button"
            onClick={() => setReorderOpen(true)}
            className="min-h-12 flex-1 rounded-xl bg-zinc-800 px-1 text-sm font-semibold text-zinc-300 active:bg-zinc-700"
            aria-label="Reorder players"
          >
            Reorder
          </button>
        </div>

        {/* Primary row: End Game */}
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

      <ScoreInputSheet
        open={activePlayerId !== null}
        playerName={activePlayer?.name ?? ''}
        onSubmit={handleScoreSubmit}
        onCancel={() => setActivePlayerId(null)}
      />

      <HistorySheet
        open={historyOpen}
        players={state.players}
        history={state.history}
        onClose={() => setHistoryOpen(false)}
      />

      <ReorderSheet
        open={reorderOpen}
        players={state.players}
        onMove={(id, toIndex) => dispatch({ type: 'MOVE_PLAYER', payload: { id, toIndex } })}
        onClose={() => setReorderOpen(false)}
      />
    </div>
  );
}
