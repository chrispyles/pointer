import { createContext, useContext, useEffect, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';
import { gameReducer, type GameAction } from './gameReducer';
import { type GameState, initialState } from './types';

const STORAGE_KEY = 'pointer-game-state';

function loadInitialState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    // Games saved by earlier versions lack newer fields, so fill those in with the defaults
    if (raw) return { ...initialState, ...(JSON.parse(raw) as Partial<GameState>) };
  } catch {
    // Corrupted data — fall through to initialState
  }
  return initialState;
}

interface GameContextValue {
  state: GameState;
  dispatch: Dispatch<GameAction>;
}

const GameContext = createContext<GameContextValue | null>(null);

interface GameProviderProps {
  children: ReactNode;
  /** Override the initial state (used in tests). When omitted, loads from localStorage. */
  initialState?: GameState;
}

export function GameProvider({ children, initialState: initOverride }: GameProviderProps) {
  const [state, dispatch] = useReducer(
    gameReducer,
    undefined,
    () => initOverride ?? loadInitialState()
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return ctx;
}
