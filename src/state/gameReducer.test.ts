import { gameReducer } from './gameReducer';
import { initialState, type GameState } from './types';

// Helper to build a state with players for testing transitions that
// require players to be present (e.g. UPDATE_SCORE, PLAY_AGAIN).
function stateWithPlayers(...names: string[]): GameState {
  return names.reduce((s, name) => {
    return gameReducer(s, { type: 'ADD_PLAYER', payload: { name } });
  }, initialState);
}

describe('gameReducer', () => {
  describe('ADD_PLAYER', () => {
    it('appends the player to the list', () => {
      const next = gameReducer(initialState, { type: 'ADD_PLAYER', payload: { name: 'Alice' } });
      expect(next.players).toHaveLength(1);
      expect(next.players[0].name).toBe('Alice');
    });

    it('initialises the player score to 0', () => {
      const next = gameReducer(initialState, { type: 'ADD_PLAYER', payload: { name: 'Alice' } });
      const id = next.players[0].id;
      expect(next.scores[id]).toBe(0);
    });

    it('assigns a unique id to each player', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      expect(s.players[0].id).not.toBe(s.players[1].id);
    });

    it('preserves existing players when adding a new one', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      expect(s.players).toHaveLength(2);
      expect(s.players.map((p) => p.name)).toEqual(['Alice', 'Bob']);
    });

    it('does not mutate the input state', () => {
      const original = { ...initialState };
      gameReducer(initialState, { type: 'ADD_PLAYER', payload: { name: 'Alice' } });
      expect(initialState.players).toEqual(original.players);
    });
  });

  describe('REMOVE_PLAYER', () => {
    it('removes the player from the list', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const aliceId = s.players[0].id;
      const next = gameReducer(s, { type: 'REMOVE_PLAYER', payload: { id: aliceId } });
      expect(next.players).toHaveLength(1);
      expect(next.players[0].name).toBe('Bob');
    });

    it('removes the player score entry', () => {
      const s = stateWithPlayers('Alice');
      const aliceId = s.players[0].id;
      const next = gameReducer(s, { type: 'REMOVE_PLAYER', payload: { id: aliceId } });
      expect(next.scores[aliceId]).toBeUndefined();
    });

    it('preserves other players when removing one', () => {
      const s = stateWithPlayers('Alice', 'Bob', 'Carol');
      const bobId = s.players[1].id;
      const next = gameReducer(s, { type: 'REMOVE_PLAYER', payload: { id: bobId } });
      expect(next.players.map((p) => p.name)).toEqual(['Alice', 'Carol']);
    });

    it('removes history entries for the removed player', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const aliceId = s.players[0].id;
      const bobId = s.players[1].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id: aliceId, delta: 10 } });
      const s3 = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id: bobId, delta: 5 } });
      const next = gameReducer(s3, { type: 'REMOVE_PLAYER', payload: { id: aliceId } });
      expect(next.history).toHaveLength(1);
      expect(next.history[0].playerId).toBe(bobId);
    });
  });

  describe('MOVE_PLAYER', () => {
    const start = stateWithPlayers('Alice', 'Bob', 'Carol');
    const names = (s: GameState) => s.players.map((p) => p.name).join(' ');
    const move = (s: GameState, name: string, toIndex: number) =>
      gameReducer(s, {
        type: 'MOVE_PLAYER',
        payload: { id: s.players.find((p) => p.name === name)?.id ?? 'unknown', toIndex },
      });

    it.each([
      ['down one', 'Alice', 1, 'Bob Alice Carol'],
      ['up one', 'Carol', 1, 'Alice Carol Bob'],
      ['to the end', 'Alice', 2, 'Bob Carol Alice'],
      ['to the start', 'Carol', 0, 'Carol Alice Bob'],
      ['past the end', 'Alice', 9, 'Bob Carol Alice'],
      ['past the start', 'Carol', -1, 'Carol Alice Bob'],
    ])('moves a player %s', (_, name, toIndex, expected) => {
      expect(names(move(start, name, toIndex))).toBe(expected);
    });

    it('returns the same state for an unknown player or an unchanged position', () => {
      expect(move(start, 'Nobody', 0)).toBe(start);
      expect(move(start, 'Bob', 1)).toBe(start);
      expect(move(start, 'Alice', -1)).toBe(start);
    });

    it('does not mutate the input state', () => {
      move(start, 'Alice', 2);
      expect(names(start)).toBe('Alice Bob Carol');
    });

    it('leaves everything else alone, and is kept by Undo and Play Again', () => {
      const id = start.players[0].id;
      const scored = gameReducer(start, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      const moved = move(scored, 'Alice', 2);
      expect({ ...moved, players: scored.players }).toEqual(scored);
      const undone = gameReducer(moved, { type: 'UNDO_SCORE' });
      expect(names(undone)).toBe('Bob Carol Alice');
      expect(undone.scores[id]).toBe(0);
      expect(names(gameReducer(moved, { type: 'PLAY_AGAIN' }))).toBe('Bob Carol Alice');
    });
  });

  describe('SET_LOWEST_WINS', () => {
    const turnOn = { type: 'SET_LOWEST_WINS', payload: { lowestWins: true } } as const;
    const turnOff = { type: 'SET_LOWEST_WINS', payload: { lowestWins: false } } as const;

    it('is off in a new game', () => {
      expect(initialState.lowestWins).toBe(false);
    });

    it.each(['setup', 'game', 'summary'] as const)(
      'turns on and off in the %s phase without changing anything else',
      (phase) => {
        const s = stateWithPlayers('Alice', 'Bob');
        const scored = gameReducer(s, {
          type: 'UPDATE_SCORE',
          payload: { id: s.players[0].id, delta: 13 },
        });
        const before = { ...scored, phase };
        const on = gameReducer(before, turnOn);
        expect(on).toEqual({ ...before, lowestWins: true });
        expect(gameReducer(on, turnOff)).toEqual(before);
      }
    );

    it('does not mutate the input state', () => {
      gameReducer(initialState, turnOn);
      expect(initialState.lowestWins).toBe(false);
    });

    it('is kept when players are added and removed, and when the game starts and ends', () => {
      const added = gameReducer(gameReducer(initialState, turnOn), {
        type: 'ADD_PLAYER',
        payload: { name: 'Alice' },
      });
      expect(added.lowestWins).toBe(true);
      const removed = gameReducer(added, {
        type: 'REMOVE_PLAYER',
        payload: { id: added.players[0].id },
      });
      expect(removed.lowestWins).toBe(true);
      const started = gameReducer(added, { type: 'START_GAME' });
      expect(started.lowestWins).toBe(true);
      expect(gameReducer(started, { type: 'END_GAME' }).lowestWins).toBe(true);
    });

    it('is kept by Undo, which still reverses the latest score', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const scored = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      const undone = gameReducer(gameReducer(scored, turnOn), { type: 'UNDO_SCORE' });
      expect(undone.lowestWins).toBe(true);
      expect(undone.scores[id]).toBe(0);
    });

    it('is kept by Play Again and cleared by New Game', () => {
      const s = gameReducer(stateWithPlayers('Alice', 'Bob'), turnOn);
      expect(gameReducer(s, { type: 'PLAY_AGAIN' }).lowestWins).toBe(true);
      expect(gameReducer(s, { type: 'NEW_GAME' }).lowestWins).toBe(false);
    });
  });

  describe('START_GAME', () => {
    it('transitions phase from setup to game', () => {
      const next = gameReducer(initialState, { type: 'START_GAME' });
      expect(next.phase).toBe('game');
    });

    it('preserves players and scores', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const next = gameReducer(s, { type: 'START_GAME' });
      expect(next.players).toEqual(s.players);
      expect(next.scores).toEqual(s.scores);
    });
  });

  describe('UPDATE_SCORE', () => {
    it('adds a positive delta to the player score', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const next = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      expect(next.scores[id]).toBe(13);
    });

    it('applies a negative delta (subtracts from score)', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 20 } });
      const next = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id, delta: -5 } });
      expect(next.scores[id]).toBe(15);
    });

    it('accumulates score across multiple updates', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 10 } });
      const s3 = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id, delta: 3 } });
      expect(s3.scores[id]).toBe(13);
    });

    it('does not affect other players scores', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const aliceId = s.players[0].id;
      const bobId = s.players[1].id;
      const next = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id: aliceId, delta: 26 } });
      expect(next.scores[bobId]).toBe(0);
    });

    it('appends an entry to history', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const next = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      expect(next.history).toHaveLength(1);
      expect(next.history[0]).toEqual({ playerId: id, delta: 13 });
    });

    it('accumulates history across multiple updates', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 10 } });
      const s3 = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id, delta: -5 } });
      expect(s3.history).toHaveLength(2);
      expect(s3.history[1]).toEqual({ playerId: id, delta: -5 });
    });
  });

  describe('UNDO_SCORE', () => {
    it('returns state unchanged when history is empty', () => {
      const s = stateWithPlayers('Alice');
      const result = gameReducer(s, { type: 'UNDO_SCORE' });
      expect(result).toBe(s);
    });

    it('reverts the most recent score delta', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      const next = gameReducer(s2, { type: 'UNDO_SCORE' });
      expect(next.scores[id]).toBe(0);
    });

    it('removes the last entry from history', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 13 } });
      const next = gameReducer(s2, { type: 'UNDO_SCORE' });
      expect(next.history).toHaveLength(0);
    });

    it('only undoes the most recent entry when there are multiple', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 10 } });
      const s3 = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id, delta: 5 } });
      const next = gameReducer(s3, { type: 'UNDO_SCORE' });
      expect(next.scores[id]).toBe(10);
      expect(next.history).toHaveLength(1);
    });

    it('does not mutate the input state', () => {
      const s = stateWithPlayers('Alice');
      const id = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id, delta: 7 } });
      const originalHistory = [...s2.history];
      gameReducer(s2, { type: 'UNDO_SCORE' });
      expect(s2.history).toEqual(originalHistory);
    });
  });

  describe('END_GAME', () => {
    it('transitions phase to summary', () => {
      const s = { ...stateWithPlayers('Alice'), phase: 'game' as const };
      const next = gameReducer(s, { type: 'END_GAME' });
      expect(next.phase).toBe('summary');
    });

    it('preserves players and scores', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const aliceId = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id: aliceId, delta: 42 } });
      const next = gameReducer(s2, { type: 'END_GAME' });
      expect(next.scores[aliceId]).toBe(42);
      expect(next.players).toEqual(s.players);
    });
  });

  describe('PLAY_AGAIN', () => {
    it('transitions phase back to game', () => {
      const s = { ...stateWithPlayers('Alice'), phase: 'summary' as const };
      const next = gameReducer(s, { type: 'PLAY_AGAIN' });
      expect(next.phase).toBe('game');
    });

    it('resets all scores to 0', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const aliceId = s.players[0].id;
      const bobId = s.players[1].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id: aliceId, delta: 15 } });
      const s3 = gameReducer(s2, { type: 'UPDATE_SCORE', payload: { id: bobId, delta: 7 } });
      const next = gameReducer(s3, { type: 'PLAY_AGAIN' });
      expect(next.scores[aliceId]).toBe(0);
      expect(next.scores[bobId]).toBe(0);
    });

    it('preserves the player list', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const next = gameReducer(s, { type: 'PLAY_AGAIN' });
      expect(next.players.map((p) => p.name)).toEqual(['Alice', 'Bob']);
    });

    it('clears the score history', () => {
      const s = stateWithPlayers('Alice');
      const aliceId = s.players[0].id;
      const s2 = gameReducer(s, { type: 'UPDATE_SCORE', payload: { id: aliceId, delta: 10 } });
      const next = gameReducer(s2, { type: 'PLAY_AGAIN' });
      expect(next.history).toHaveLength(0);
    });
  });

  describe('NEW_GAME', () => {
    it('returns the initial state', () => {
      const s = stateWithPlayers('Alice', 'Bob');
      const next = gameReducer(s, { type: 'NEW_GAME' });
      expect(next).toEqual(initialState);
    });
  });

  describe('unknown action', () => {
    it('returns the current state unchanged', () => {
      const next = gameReducer(initialState, { type: 'UNKNOWN' } as never);
      expect(next).toBe(initialState);
    });
  });
});
