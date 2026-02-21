import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { useGame } from '../../state/GameContext'

const INCREMENT_OPTIONS = [1, 5, 10, 25, 50, 100]

export function SetupScreen() {
  const { state, dispatch } = useGame()
  const [nameInput, setNameInput] = useState('')
  const [addError, setAddError] = useState('')

  function handleAdd() {
    const trimmed = nameInput.trim()
    if (!trimmed) {
      setAddError('Name cannot be empty.')
      return
    }
    if (state.players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
      setAddError('That name is already taken.')
      return
    }
    if (state.players.length >= 10) {
      setAddError('Maximum 10 players.')
      return
    }
    dispatch({ type: 'ADD_PLAYER', payload: { name: trimmed } })
    setNameInput('')
    setAddError('')
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (state.players.length < 2) return
    dispatch({ type: 'START_GAME' })
  }

  const canStart = state.players.length >= 2

  return (
    <div className="flex min-h-dvh flex-col bg-white px-4 py-6 dark:bg-zinc-950">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">New Game</h1>

      {/* Player name input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => {
            setNameInput(e.target.value)
            setAddError('')
          }}
          onKeyDown={handleKeyDown}
          placeholder="Player name"
          className="min-h-12 flex-1 rounded-xl border border-zinc-300 bg-white px-4 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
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
      {addError && <p className="mt-1 text-sm text-red-500">{addError}</p>}

      {/* Player list */}
      {state.players.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2" aria-label="Players">
          {state.players.map((player) => (
            <li
              key={player.id}
              className="flex items-center justify-between rounded-xl bg-zinc-100 px-4 py-3 dark:bg-zinc-800"
            >
              <span className="text-base text-zinc-900 dark:text-white">{player.name}</span>
              <button
                type="button"
                onClick={() => dispatch({ type: 'REMOVE_PLAYER', payload: { id: player.id } })}
                className="flex min-h-12 min-w-12 items-center justify-center text-xl text-zinc-400 active:text-red-500"
                aria-label={`Remove ${player.name}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Score increment selector */}
      <div className="mt-6">
        <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">Score increment</p>
        <div role="group" aria-label="Score increment" className="flex flex-wrap gap-2">
          {INCREMENT_OPTIONS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => dispatch({ type: 'SET_INCREMENT', payload: { increment: value } })}
              className={`min-h-12 min-w-12 rounded-xl px-4 text-base font-semibold ${
                state.increment === value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-zinc-100 text-zinc-700 active:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:active:bg-zinc-700'
              }`}
              aria-pressed={state.increment === value}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* Start Game */}
      <div className="mt-auto pt-8">
        {!canStart && (
          <p className="mb-2 text-center text-sm text-zinc-400 dark:text-zinc-500">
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
    </div>
  )
}
