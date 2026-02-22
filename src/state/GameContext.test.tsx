import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GameProvider, useGame } from './GameContext';
import { initialState } from './types';

const STORAGE_KEY = 'pointer-game-state';

/** A simple consumer component that exposes state and a dispatch trigger. */
function PhaseDisplay() {
  const { state, dispatch } = useGame();
  return (
    <div>
      <span data-testid="phase">{state.phase}</span>
      <span data-testid="player-count">{state.players.length}</span>
      <button onClick={() => dispatch({ type: 'ADD_PLAYER', payload: { name: 'Alice' } })}>
        Add Alice
      </button>
    </div>
  );
}

describe('GameContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('loadInitialState', () => {
    it('starts with setup phase when localStorage is empty', () => {
      render(
        <GameProvider>
          <PhaseDisplay />
        </GameProvider>
      );
      expect(screen.getByTestId('phase')).toHaveTextContent('setup');
    });

    it('loads phase from localStorage when data is present', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...initialState, phase: 'game' }));
      render(
        <GameProvider>
          <PhaseDisplay />
        </GameProvider>
      );
      expect(screen.getByTestId('phase')).toHaveTextContent('game');
    });

    it('falls back to initialState when localStorage contains invalid JSON', () => {
      localStorage.setItem(STORAGE_KEY, 'not-valid-json{{{');
      render(
        <GameProvider>
          <PhaseDisplay />
        </GameProvider>
      );
      expect(screen.getByTestId('phase')).toHaveTextContent('setup');
    });

    it('uses the initialState override prop instead of localStorage', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...initialState, phase: 'summary' }));
      render(
        <GameProvider initialState={{ ...initialState, phase: 'game' }}>
          <PhaseDisplay />
        </GameProvider>
      );
      // override wins over localStorage
      expect(screen.getByTestId('phase')).toHaveTextContent('game');
    });
  });

  describe('persistence', () => {
    it('writes state to localStorage on mount', () => {
      render(
        <GameProvider>
          <PhaseDisplay />
        </GameProvider>
      );
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
      expect(stored.phase).toBe('setup');
    });

    it('updates localStorage when state changes via dispatch', async () => {
      render(
        <GameProvider>
          <PhaseDisplay />
        </GameProvider>
      );
      await act(async () => {
        await userEvent.click(screen.getByRole('button', { name: 'Add Alice' }));
      });
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
      expect(stored.players).toHaveLength(1);
      expect(stored.players[0].name).toBe('Alice');
    });
  });
});
