export type GamePhase = 'setup' | 'game' | 'summary'

export interface Player {
  id: string
  name: string
}

export interface GameState {
  phase: GamePhase
  players: Player[]
  scores: Record<string, number>
  increment: number
}

export const initialState: GameState = {
  phase: 'setup',
  players: [],
  scores: {},
  increment: 1,
}
