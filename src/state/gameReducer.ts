import { type GameState, initialState } from './types';

export type GameAction =
  | { type: 'ADD_PLAYER'; payload: { name: string } }
  | { type: 'REMOVE_PLAYER'; payload: { id: string } }
  | { type: 'MOVE_PLAYER'; payload: { id: string; toIndex: number } }
  | { type: 'SET_LOWEST_WINS'; payload: { lowestWins: boolean } }
  | { type: 'START_GAME' }
  | { type: 'UPDATE_SCORE'; payload: { id: string; delta: number } }
  | { type: 'UNDO_SCORE' }
  | { type: 'END_GAME' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'NEW_GAME' };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_PLAYER': {
      const id = crypto.randomUUID();
      return {
        ...state,
        players: [...state.players, { id, name: action.payload.name }],
        scores: { ...state.scores, [id]: 0 },
      };
    }

    case 'REMOVE_PLAYER': {
      const newScores = { ...state.scores };
      delete newScores[action.payload.id];
      return {
        ...state,
        players: state.players.filter((p) => p.id !== action.payload.id),
        scores: newScores,
        history: state.history.filter((e) => e.playerId !== action.payload.id),
      };
    }

    case 'MOVE_PLAYER': {
      const from = state.players.findIndex((p) => p.id === action.payload.id);
      const to = Math.max(0, Math.min(action.payload.toIndex, state.players.length - 1));
      if (from === -1 || from === to) return state;
      const players = [...state.players];
      const [moved] = players.splice(from, 1);
      players.splice(to, 0, moved);
      return { ...state, players };
    }

    case 'SET_LOWEST_WINS':
      return { ...state, lowestWins: action.payload.lowestWins };

    case 'START_GAME':
      return { ...state, phase: 'game' };

    case 'UPDATE_SCORE':
      return {
        ...state,
        scores: {
          ...state.scores,
          [action.payload.id]: state.scores[action.payload.id] + action.payload.delta,
        },
        history: [...state.history, { playerId: action.payload.id, delta: action.payload.delta }],
      };

    case 'UNDO_SCORE': {
      if (state.history.length === 0) return state;
      const last = state.history[state.history.length - 1];
      return {
        ...state,
        scores: {
          ...state.scores,
          [last.playerId]: state.scores[last.playerId] - last.delta,
        },
        history: state.history.slice(0, -1),
      };
    }

    case 'END_GAME':
      return { ...state, phase: 'summary' };

    case 'PLAY_AGAIN':
      return {
        ...state,
        phase: 'game',
        scores: Object.fromEntries(state.players.map((p) => [p.id, 0])),
        history: [],
      };

    case 'NEW_GAME':
      return initialState;

    default:
      return state;
  }
}
