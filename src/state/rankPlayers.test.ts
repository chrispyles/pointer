import { rankPlayers } from './rankPlayers';

const PLAYERS = ['Alice', 'Bob', 'Carol'].map((name) => ({ id: name, name }));

function rank(totals: [number, number, number], lowestWins: boolean) {
  const scores = { Alice: totals[0], Bob: totals[1], Carol: totals[2] };
  return rankPlayers({ players: PLAYERS, scores, lowestWins }).map((p) => p.name);
}

describe('rankPlayers', () => {
  it('puts the highest total first by default', () => {
    expect(rank([20, 35, 10], false)).toEqual(['Bob', 'Alice', 'Carol']);
  });

  it('puts the lowest total first when the lowest wins', () => {
    expect(rank([20, 35, 10], true)).toEqual(['Carol', 'Alice', 'Bob']);
  });

  it('ranks negative totals', () => {
    expect(rank([0, -5, 3], false)).toEqual(['Carol', 'Alice', 'Bob']);
    expect(rank([0, -5, 3], true)).toEqual(['Bob', 'Alice', 'Carol']);
  });

  it.each([true, false])('keeps ties in the order added (lowest wins: %s)', (lowestWins) => {
    expect(rank([7, 7, 7], lowestWins)).toEqual(['Alice', 'Bob', 'Carol']);
  });

  it('returns no players when there are none', () => {
    expect(rankPlayers({ players: [], scores: {}, lowestWins: false })).toEqual([]);
  });

  it('does not change its input', () => {
    const players = [...PLAYERS];
    rankPlayers({ players, scores: { Alice: 1, Bob: 2, Carol: 3 }, lowestWins: false });
    expect(players).toEqual(PLAYERS);
  });
});
