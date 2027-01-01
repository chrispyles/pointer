export type GamePhase = 'setup' | 'game' | 'summary';

export interface Player {
  id: string;
  name: string;
}

export interface ScoreEntry {
  playerId: string;
  delta: number;
}

export interface GameState {
  phase: GamePhase;
  players: Player[];
  scores: Record<string, number>;
  history: ScoreEntry[];
  /** Whether the lowest total wins, as in Hearts. Otherwise the highest does. */
  lowestWins: boolean;
}

export const initialState: GameState = {
  phase: 'setup',
  players: [],
  scores: {},
  history: [],
  lowestWins: false,
};
