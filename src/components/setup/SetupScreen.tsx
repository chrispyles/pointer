import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { useGame } from '../../state/GameContext';
import { ReorderablePlayerList } from '../shared/ReorderablePlayerList';

export function SetupScreen() {
  const { state, dispatch } = useGame();
  const [nameInput, setNameInput] = useState('');
  const [addError, setAddError] = useState('');

  function handleAdd() {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setAddError('Name cannot be empty.');
      return;
    }
    if (state.players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
      setAddError('That name is already taken.');
      return;
    }
    if (state.players.length >= 10) {
      setAddError('Maximum 10 players.');
      return;
    }
    dispatch({ type: 'ADD_PLAYER', payload: { name: trimmed } });
    setNameInput('');
    setAddError('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (state.players.length < 2) return;
    dispatch({ type: 'START_GAME' });
  }

  const canStart = state.players.length >= 2;

  return (
    <main className="flex min-h-dvh flex-col bg-white px-4 py-6 dark:bg-zinc-950">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">New Game</h1>

      {/* Player name input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => {
            setNameInput(e.target.value);
            setAddError('');
          }}
          onKeyDown={handleKeyDown}
          placeholder="Player name"
          className="min-h-12 flex-1 rounded-xl border border-zinc-300 bg-white px-4 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-400"
          aria-label="Player name"
          maxLength={40}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="min-h-12 min-w-12 rounded-xl bg-indigo-600 px-4 text-base font-semibold text-white active:bg-indigo-700"
        >
          Add
        </button>
      </div>
      {addError && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{addError}</p>}

      {/* Player list */}
      {state.players.length > 0 && (
        <div className="mt-4">
          <ReorderablePlayerList
            players={state.players}
            onMove={(id, toIndex) => dispatch({ type: 'MOVE_PLAYER', payload: { id, toIndex } })}
            renderActions={(player) => (
              <button
                type="button"
                onClick={() => dispatch({ type: 'REMOVE_PLAYER', payload: { id: player.id } })}
                className="flex min-h-12 min-w-12 items-center justify-center text-xl text-zinc-600 active:text-red-600 dark:text-zinc-400 dark:active:text-red-400"
                aria-label={`Remove ${player.name}`}
              >
                ×
              </button>
            )}
          />
        </div>
      )}

      {/* Scoring rule and Start Game */}
      <div className="mt-auto pt-8">
        <label className="mb-4 flex min-h-12 items-center justify-between gap-4 text-base text-zinc-900 dark:text-white">
          Lowest score wins
          <input
            type="checkbox"
            role="switch"
            checked={state.lowestWins}
            onChange={(e) =>
              dispatch({ type: 'SET_LOWEST_WINS', payload: { lowestWins: e.target.checked } })
            }
            className="relative h-8 w-14 shrink-0 appearance-none rounded-full bg-zinc-500 transition-colors before:absolute before:top-1 before:left-1 before:size-6 before:rounded-full before:bg-white before:transition-transform checked:bg-indigo-600 checked:before:translate-x-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          />
        </label>
        {!canStart && (
          <p className="mb-2 text-center text-sm text-zinc-600 dark:text-zinc-400">
            Add at least 2 players to start
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            disabled={!canStart}
            className="min-h-12 w-full rounded-xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white disabled:opacity-40 active:bg-indigo-700"
          >
            Start Game
          </button>
        </form>
      </div>
    </main>
  );
}
