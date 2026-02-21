import { type GameState, initialState } from './types'

export type GameAction =
  | { type: 'ADD_PLAYER'; payload: { name: string } }
  | { type: 'REMOVE_PLAYER'; payload: { id: string } }
  | { type: 'SET_INCREMENT'; payload: { increment: number } }
  | { type: 'START_GAME' }
  | { type: 'UPDATE_SCORE'; payload: { id: string; delta: number } }
  | { type: 'END_GAME' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'NEW_GAME' }

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_PLAYER': {
      const id = crypto.randomUUID()
      return {
        ...state,
        players: [...state.players, { id, name: action.payload.name }],
        scores: { ...state.scores, [id]: 0 },
      }
    }

    case 'REMOVE_PLAYER': {
      const newScores = { ...state.scores }
      delete newScores[action.payload.id]
      return {
        ...state,
        players: state.players.filter((p) => p.id !== action.payload.id),
        scores: newScores,
      }
    }

    case 'SET_INCREMENT':
      return { ...state, increment: action.payload.increment }

    case 'START_GAME':
      return { ...state, phase: 'game' }

    case 'UPDATE_SCORE':
      return {
        ...state,
        scores: {
          ...state.scores,
          [action.payload.id]: state.scores[action.payload.id] + action.payload.delta,
        },
      }

    case 'END_GAME':
      return { ...state, phase: 'summary' }

    case 'PLAY_AGAIN':
      return {
        ...state,
        phase: 'game',
        scores: Object.fromEntries(state.players.map((p) => [p.id, 0])),
      }

    case 'NEW_GAME':
      return initialState

    default:
      return state
  }
}
