import { type ReactNode } from 'react';
import { render } from '@testing-library/react';
import { GameProvider } from '../state/GameContext';
import type { GameState } from '../state/types';
import { gameReducer } from '../state/gameReducer';
import { initialState } from '../state/types';
import type { GameAction } from '../state/gameReducer';

/**
 * Builds a GameState by applying a sequence of actions to initialState.
 * Useful for seeding component tests without touching the UI.
 */
export function buildState(...actions: GameAction[]): GameState {
  return actions.reduce(gameReducer, initialState);
}

/**
 * Renders a component inside a GameProvider with an optional pre-seeded state.
 * Defaults to initialState so tests are always isolated from localStorage.
 */
export function renderWithGame(ui: ReactNode, state: GameState = initialState) {
  return render(<GameProvider initialState={state}>{ui}</GameProvider>);
}
